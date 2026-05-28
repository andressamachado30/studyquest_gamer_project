
package com.studyquest.controller;

import com.studyquest.model.Player;
import com.studyquest.repository.PlayerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/players")
@CrossOrigin("*")
public class PlayerController {

    private final PlayerRepository repository;

    public PlayerController(PlayerRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Player> getAll() {
        return repository.findAll();
    }

    @PostMapping
    public Player save(@RequestBody Player player) {
        return repository.save(player);
    }
}
