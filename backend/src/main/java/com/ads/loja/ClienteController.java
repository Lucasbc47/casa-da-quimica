package com.ads.loja;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
public class ClienteController {

    @GetMapping("/api/cliente/{cpf}")
    public Cliente carregarDetalhe(@PathVariable("cpf") String cpf) {
        var obj = new Cliente(); // TODO usar banco de dados
        obj.setNome("cliente um");
        obj.setEmail("cliente@gmail.com");
        obj.setSenha("zLKcli3x_90-");
        obj.setCpf("824.430.720-02");
        obj.setTelefone("+551198213667");
        return obj;
    }

    @PostMapping("/api/cliente/")
    public String gravar(@RequestBody Cliente obj) {
        return "Cliente gravado com sucesso " + obj.getNome();
    }

    @PutMapping("/api/cliente/{cpf}")
    public String atualizar(@PathVariable("cpf") String cpf, @RequestBody Cliente obj) {
        // TODO atualizar no banco
        return "Cliente " + cpf + " atualizado com sucesso " + obj.getNome();
    }

    @DeleteMapping("/api/cliente/{cpf}")
    public String excluir(@PathVariable("cpf") String cpf) {
        // TODO excluir do banco
        return "Cliente " + cpf + " excluido com sucesso";
    }

    

}
