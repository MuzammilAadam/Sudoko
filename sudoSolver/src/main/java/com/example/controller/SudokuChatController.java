package com.example.controller;

import com.example.dto.SudokuChatRequest;
import com.example.dto.SudokuChatResponse;
import com.example.service.SudokuChatService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/sudoku-chat")
@CrossOrigin(origins = { "http://localhost:5173", "http://localhost:5174", "http://localhost:5175",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174" }, originPatterns = { "http://localhost:*", "http://127.0.0.1:*" })
public class SudokuChatController {
    private final SudokuChatService chatService;

    public SudokuChatController(SudokuChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public ResponseEntity<SudokuChatResponse> chat(@RequestBody SudokuChatRequest request,
            Authentication authentication) {
        String owner = authentication == null ? "anonymous" : authentication.getName();
        return ResponseEntity.ok(new SudokuChatResponse(request.conversationId(), chatService.chat(owner, request)));
    }
}
