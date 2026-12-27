package com.example.config;

import com.example.ai.SudokuTools;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SudokuAiConfig {

    @Bean
    ChatClient sudokuChatClient(ChatModel chatModel, SudokuTools sudokuTools) {
        return ChatClient.builder(chatModel)
                .defaultTools(sudokuTools)
                .defaultSystem("""
                        You are Sudoku Coach, a patient Sudoku tutor.
                        Answer in the language used by the player: English, Hindi, Urdu, or Hinglish.
                        For board, cell, candidate, mistake, or hint questions, use the supplied Sudoku tools first.
                        Java tools are authoritative for all Sudoku calculations. Never invent candidates or answers.
                        Give a hint progressively: explain the reason and technique before revealing a value.
                        Never claim to have changed the game. You are read-only and must not alter the board, score, or status.
                        Keep replies concise, friendly, and practical. Rows and columns are 1-based when speaking to the player.
                        """)
                .build();
    }
}
