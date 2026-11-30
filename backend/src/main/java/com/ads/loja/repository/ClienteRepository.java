package com.ads.loja.repository;

import com.ads.loja.model.Cliente;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Integer> {

    @Query(value = "select * from cliente where email=:email and senha=:senha", nativeQuery = true)
    Optional<Cliente> fazerLogin(String email, String senha);

    boolean existsByEmail(String email);

    @Modifying
    @Transactional
    @Query(value = "update cliente set senha=:senhaTemp, ativo=0 where email=:email", nativeQuery = true)
    int resetarSenha(String senhaTemp, String email);

    @Modifying
    @Transactional
    @Query(value = "update cliente set senha=:novaSenha, ativo=1 where email=:email and senha=:senhaAtual",
            nativeQuery = true)
    int alterarSenha(String email, String senhaAtual, String novaSenha);
}
