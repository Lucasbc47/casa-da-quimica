package com.ads.loja.dto;

// Corpo do PATCH /api/cliente/alterarSenha
public record AlterarSenhaRequest(String email, String senhaAtual, String novaSenha) {
}
