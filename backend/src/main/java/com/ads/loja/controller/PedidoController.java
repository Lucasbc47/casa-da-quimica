package com.ads.loja.controller;

import com.ads.loja.model.ItemPedido;
import com.ads.loja.model.Pedido;
import com.ads.loja.model.Produto;
import com.ads.loja.repository.ClienteRepository;
import com.ads.loja.repository.PedidoRepository;
import com.ads.loja.repository.ProdutoRepository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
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
public class PedidoController {

    @Autowired
    private PedidoRepository bd;

    @Autowired
    private ProdutoRepository produtos;

    @Autowired
    private ClienteRepository clientes;

    @GetMapping("/api/pedido/{codigo}")
    public Pedido carregar(@PathVariable("codigo") int codigo) {
        return bd.findById(codigo)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido não encontrado"));
    }

    @GetMapping("/api/pedido/cliente/{codigo}")
    public List<Pedido> listarPorCliente(@PathVariable("codigo") int codigo) {
        return bd.listarPorCliente(codigo);
    }

    // O front manda só codigoProduto e quantidade de cada item.
    // Preço, nome e total são calculados aqui com os dados do banco, e o estoque é baixado.
    @PostMapping("/api/pedido")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Pedido gravar(@RequestBody Pedido obj) {
        if (!clientes.existsById(obj.getCodigoCliente())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Faça login para finalizar o pedido");
        }
        if (obj.getItens().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A cesta está vazia");
        }

        double total = 0;
        for (ItemPedido itm : obj.getItens()) {
            Produto p = produtos.findById(itm.getCodigoProduto())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Produto não encontrado"));
            if (itm.getQuantidade() <= 0 || itm.getQuantidade() > p.getQuantidade()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Estoque insuficiente para " + p.getNome());
            }
            p.setQuantidade(p.getQuantidade() - itm.getQuantidade());

            itm.setNomeProduto(p.getNome());
            itm.setValor(p.precoFinal());
            itm.setPedido(obj);
            total += p.precoFinal() * itm.getQuantidade();
        }

        obj.setCodigoPedido(0);
        obj.setValorTotal(Math.round(total * 100) / 100.0);
        return bd.save(obj);
    }

    @PutMapping("/api/pedido")
    public Pedido alterar(@RequestBody Pedido obj) {
        Pedido atual = carregar(obj.getCodigoPedido());
        // Só dados de entrega podem mudar depois do pedido feito
        atual.setEntrega(obj.getEntrega());
        atual.setObs(obj.getObs());
        return bd.save(atual);
    }

    @DeleteMapping("/api/pedido/{codigo}")
    public String apagar(@PathVariable("codigo") int codigo) {
        if (!bd.existsById(codigo)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Pedido não encontrado");
        }
        bd.deleteById(codigo);
        return "Pedido removido com sucesso!";
    }
}
