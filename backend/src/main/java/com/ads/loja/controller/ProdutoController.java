package com.ads.loja.controller;

import com.ads.loja.model.Produto;
import com.ads.loja.repository.ProdutoRepository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@CrossOrigin(origins = "*")
public class ProdutoController {

    @Autowired
    private ProdutoRepository bd;

    @GetMapping("/api/produto/vitrine")
    public List<Produto> carregarVitrine() {
        return bd.carregarVitrine();
    }

    @GetMapping("/api/produto/busca/{termo}")
    public List<Produto> buscar(@PathVariable("termo") String termo) {
        return bd.fazerBusca("%" + termo.trim() + "%");
    }

    @GetMapping("/api/produto/{codigo}")
    public Produto carregar(@PathVariable("codigo") int codigo) {
        return bd.findById(codigo)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto não encontrado"));
    }

    @PostMapping("/api/produto")
    @ResponseStatus(HttpStatus.CREATED)
    public Produto gravar(@RequestBody Produto obj) {
        obj.setCodigo(0);
        return bd.save(obj);
    }

    @PutMapping("/api/produto")
    public Produto alterar(@RequestBody Produto obj) {
        if (!bd.existsById(obj.getCodigo())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto não encontrado");
        }
        return bd.save(obj);
    }

    @DeleteMapping("/api/produto/{codigo}")
    public String remover(@PathVariable("codigo") int codigo) {
        if (!bd.existsById(codigo)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto não encontrado");
        }
        bd.deleteById(codigo);
        return "Produto removido com sucesso!";
    }
}
