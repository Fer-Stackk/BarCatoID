package com.bar.barbackend.security;

import com.bar.barbackend.model.Administrador;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public class CustomUserDetails implements UserDetails {

    private final Administrador administrador;

    public CustomUserDetails(Administrador administrador) {
        this.administrador = administrador;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_ADMIN"));
    }

    @Override
    public String getPassword() {
        return administrador.getPassword();
    }

    @Override
    public String getUsername() {
        return administrador.getUsername();
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return administrador.getEstado();
    }

    public Long getId() {
        return administrador.getId();
    }

    public String getNombreCompleto() {
        return administrador.getNombre() + " " + administrador.getApellido();
    }
}