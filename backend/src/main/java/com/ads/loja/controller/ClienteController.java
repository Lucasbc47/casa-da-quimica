package com.ads.loja.controller;

import com.ads.loja.dto.AlterarSenhaRequest;
import com.ads.loja.model.Cliente;
import com.ads.loja.repository.ClienteRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@CrossOrigin(origins = "*")
public class ClienteController {

    // Sem servidor de e-mail: a senha temporária é fixa, como no exemplo de aula
    private static final String SENHA_TEMPORARIA = "Senha1234";

    @Autowired
    private ClienteRepository bd;

    @GetMapping("/api/cliente/{codigo}")
    public Cliente carregar(@PathVariable("codigo") int codigo) {
        return bd.findById(codigo)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Cliente não encontrado"));
    }

    @PostMapping("/api/cliente")
    @ResponseStatus(HttpStatus.CREATED)
    public Cliente gravar(@RequestBody Cliente obj) {
        if (bd.existsByEmail(obj.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado");
        }
        obj.setCodigo(0);
        obj.setAtivo(1);
        return bd.save(obj);
    }

    @PutMapping("/api/cliente")
    public Cliente alterar(@RequestBody Cliente obj) {
        Cliente atual = carregar(obj.getCodigo());
        // Senha e status só mudam pelos endpoints próprios
        obj.setSenha(atual.getSenha());
        obj.setAtivo(atual.getAtivo());
        return bd.save(obj);
    }

    @DeleteMapping("/api/cliente/{codigo}")
    public String apagar(@PathVariable("codigo") int codigo) {
        if (!bd.existsById(codigo)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Cliente não encontrado");
        }
        bd.deleteById(codigo);
        return "Cliente removido com sucesso!";
    }

    @PostMapping("/api/cliente/login")
    public Cliente fazerLogin(@RequestBody Cliente obj) {
        Cliente cliente = bd.fazerLogin(obj.getEmail(), obj.getSenha())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "E-mail ou senha inválidos"));
        if (cliente.getAtivo() != 1) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "Você está com uma senha temporária. Use \"Esqueci minha senha\" para criar uma nova.");
        }
        return cliente;
    }

    @PatchMapping("/api/cliente/resetarSenha")
    public String resetarSenha(@RequestBody Cliente obj) {
        bd.resetarSenha(SENHA_TEMPORARIA, obj.getEmail());
        // TODO enviar e-mail. A resposta é a mesma exista ou não o e-mail, para não revelar quem é cliente.
        return "Se o e-mail estiver cadastrado, a senha foi reiniciada. Senha temporária (demonstração): "
                + SENHA_TEMPORARIA;
    }

    @PatchMapping("/api/cliente/alterarSenha")
    public String alterarSenha(@RequestBody AlterarSenhaRequest req) {
        int alterados = bd.alterarSenha(req.email(), req.senhaAtual(), req.novaSenha());
        if (alterados == 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "E-mail ou senha atual inválidos");
        }
        return "Senha alterada com sucesso!";
    }
}
