package com.ads.loja;

// Corpo do PATCH /api/cliente/alterarSenha
public record AlterarSenhaRequest(String email, String senhaAtual, String novaSenha) {
}
