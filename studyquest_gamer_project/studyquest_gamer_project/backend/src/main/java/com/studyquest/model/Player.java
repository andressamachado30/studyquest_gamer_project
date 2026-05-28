
package com.studyquest.model;

import jakarta.persistence.*;

@Entity
public class Player {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String username;
    private Integer xp;
    private Integer coins;

    public Long getId() {
        return id;
    }

    public String getUsername() {
        return username;
    }

    public Integer getXp() {
        return xp;
    }

    public Integer getCoins() {
        return coins;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setXp(Integer xp) {
        this.xp = xp;
    }

    public void setCoins(Integer coins) {
        this.coins = coins;
    }
}
