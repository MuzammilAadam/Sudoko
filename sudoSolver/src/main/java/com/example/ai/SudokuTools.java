package com.example.ai;

import com.example.model.Game;
import com.example.model.SudokuValidator;
import com.example.service.GameService;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class SudokuTools {
    private final GameService gameService;
    private final SudokuValidator validator;

    public SudokuTools(GameService gameService, SudokuValidator validator) {
        this.gameService = gameService;
        this.validator = validator;
    }

    @Tool(description = "Get the current read-only board, difficulty and status for a game. The hidden solution is never returned.")
    public String getCurrentGameState(@ToolParam(description = "The game ID") String gameId) {
        Game game = game(gameId);
        return "difficulty=" + game.getDifficulty() + ", status=" + game.getStatus()
                + ", mistakes=" + game.getMistakes() + ", remainingChances=" + game.getRemainingChances()
                + ", board=" + boardText(game.getCurrentBoard());
    }

    @Tool(description = "Calculate the legal candidate numbers for one empty cell. Row and column are zero-based tool coordinates.")
    public String calculateCandidates(@ToolParam(description = "The game ID") String gameId,
                                      @ToolParam(description = "Zero-based row, 0 through 8") int row,
                                      @ToolParam(description = "Zero-based column, 0 through 8") int col) {
        Game game = game(gameId);
        validateCell(row, col);
        int value = game.getCurrentBoard()[row][col];
        if (value != 0) return "Cell r" + (row + 1) + "c" + (col + 1) + " already contains " + value + ".";
        return "Candidates for r" + (row + 1) + "c" + (col + 1) + ": " + candidates(game.getCurrentBoard(), row, col);
    }

    @Tool(description = "Analyze a cell and return its current value, whether it is a given, and legal candidates.")
    public String analyzeCell(@ToolParam(description = "The game ID") String gameId,
                              @ToolParam(description = "Zero-based row, 0 through 8") int row,
                              @ToolParam(description = "Zero-based column, 0 through 8") int col) {
        Game game = game(gameId);
        validateCell(row, col);
        int value = game.getCurrentBoard()[row][col];
        boolean given = game.getPuzzle()[row][col] != 0;
        return "Cell r" + (row + 1) + "c" + (col + 1) + ": value=" + value + ", given=" + given
                + (value == 0 ? ", candidates=" + candidates(game.getCurrentBoard(), row, col) : "");
    }

    @Tool(description = "Find a safe progressive hint using Java Sudoku logic. It returns a technique and target, without exposing the full solution.")
    public String generateHint(@ToolParam(description = "The game ID") String gameId) {
        Game game = game(gameId);
        int[][] board = game.getCurrentBoard();
        for (int row = 0; row < 9; row++) for (int col = 0; col < 9; col++) {
            if (board[row][col] == 0) {
                List<Integer> values = candidates(board, row, col);
                if (values.size() == 1) return "Naked Single: inspect r" + (row + 1) + "c" + (col + 1)
                        + ". Only candidate is " + values.getFirst() + ". Explain why it is forced before suggesting it.";
            }
        }
        for (int digit = 1; digit <= 9; digit++) {
            for (int row = 0; row < 9; row++) {
                List<Integer> cells = new ArrayList<>();
                for (int col = 0; col < 9; col++) if (board[row][col] == 0 && candidates(board, row, col).contains(digit)) cells.add(col);
                if (cells.size() == 1) return "Hidden Single: digit " + digit + " can go only in row " + (row + 1) + ", column " + (cells.getFirst() + 1) + ". Ask the player to identify the reason.";
            }
        }
        return "No single-step Naked Single or row Hidden Single was found. Ask the player to inspect candidates and consider columns, boxes, or Naked Pairs.";
    }

    @Tool(description = "Explain whether a proposed number conflicts with the row, column or 3x3 box. This never changes the game.")
    public String explainInvalidMove(@ToolParam(description = "The game ID") String gameId,
                                     @ToolParam(description = "Zero-based row, 0 through 8") int row,
                                     @ToolParam(description = "Zero-based column, 0 through 8") int col,
                                     @ToolParam(description = "Proposed number, 1 through 9") int value) {
        Game game = game(gameId);
        validateCell(row, col);
        if (value < 1 || value > 9) return "Number must be between 1 and 9.";
        if (game.getPuzzle()[row][col] != 0) return "That cell is a fixed puzzle clue and cannot be changed.";
        int[][] board = game.getCurrentBoard();
        List<String> conflicts = new ArrayList<>();
        for (int i = 0; i < 9; i++) if (i != col && board[row][i] == value) conflicts.add("row");
        for (int i = 0; i < 9; i++) if (i != row && board[i][col] == value) conflicts.add("column");
        int sr = row / 3 * 3, sc = col / 3 * 3;
        for (int r = sr; r < sr + 3; r++) for (int c = sc; c < sc + 3; c++) if ((r != row || c != col) && board[r][c] == value) conflicts.add("3x3 box");
        return conflicts.isEmpty() && validator.isValidMove(board, row, col, value)
                ? "The number is valid by row, column and 3x3 box rules."
                : "The number conflicts with: " + String.join(", ", conflicts.stream().distinct().toList()) + ".";
    }

    @Tool(description = "Explain a named Sudoku technique: Naked Singles, Hidden Singles, or Naked Pairs.")
    public String explainStrategy(@ToolParam(description = "Technique name") String strategy) {
        return switch (strategy.toLowerCase()) {
            case "naked single" -> "A Naked Single is a cell with exactly one legal candidate after checking its row, column and box.";
            case "hidden single" -> "A Hidden Single is a digit that appears as a candidate in only one cell of a row, column or 3x3 box.";
            case "naked pair" -> "A Naked Pair is two cells in one unit with the same two candidates; remove those two digits from every other cell in that unit.";
            default -> "Supported techniques are Naked Singles, Hidden Singles and Naked Pairs.";
        };
    }

    private Game game(String id) {
        Game game = gameService.getGame(id);
        if (game == null) throw new IllegalArgumentException("Game not found: " + id);
        return game;
    }

    private void validateCell(int row, int col) {
        if (row < 0 || row > 8 || col < 0 || col > 8) throw new IllegalArgumentException("Row and column must be between 0 and 8.");
    }

    private List<Integer> candidates(int[][] board, int row, int col) {
        List<Integer> result = new ArrayList<>();
        for (int n = 1; n <= 9; n++) if (validator.isValidMove(board, row, col, n)) result.add(n);
        return result;
    }

    private String boardText(int[][] board) {
        StringBuilder text = new StringBuilder();
        for (int[] row : board) { if (!text.isEmpty()) text.append("/"); for (int cell : row) text.append(cell == 0 ? "." : cell); }
        return text.toString();
    }
}
