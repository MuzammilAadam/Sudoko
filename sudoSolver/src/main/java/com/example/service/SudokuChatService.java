package com.example.service;

import com.example.dto.SudokuChatRequest;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class SudokuChatService {
    private record Turn(String role, String text) { }
    private final ChatClient chatClient;
    private final Map<String, Deque<Turn>> conversations = new ConcurrentHashMap<>();

    public SudokuChatService(ChatClient chatClient) { this.chatClient = chatClient; }

    public String chat(String owner, SudokuChatRequest request) {
        if (request == null || request.gameId() == null || request.message() == null || request.message().isBlank())
            throw new IllegalArgumentException("gameId and message are required.");
        String id = (owner == null ? "anonymous" : owner) + ":" + (request.conversationId() == null || request.conversationId().isBlank() ? request.gameId() : request.conversationId());
        Deque<Turn> history = conversations.computeIfAbsent(id, ignored -> new ArrayDeque<>());
        StringBuilder context = new StringBuilder();
        synchronized (history) { for (Turn turn : history) context.append(turn.role()).append(": ").append(turn.text()).append("\n"); }
        String prompt = "Game ID: " + request.gameId() + "\nConversation so far:\n" + context + "Player: " + request.message();
        // SudokuTools are already registered as default tools in SudokuAiConfig.
        // Registering them again here causes Spring AI to reject every request
        // because each tool name appears twice.
        String answer = chatClient.prompt().user(prompt).call().content();
        synchronized (history) { history.addLast(new Turn("Player", request.message())); history.addLast(new Turn("Coach", answer)); while (history.size() > 12) { history.removeFirst(); history.removeFirst(); } }
        return answer;
    }
}
