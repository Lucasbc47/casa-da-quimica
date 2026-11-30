package com.ads.loja.repository;

import com.ads.loja.model.Produto;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface ProdutoRepository extends JpaRepository<Produto, Integer> {

    // Destaques primeiro; os esgotados também aparecem (o front mostra "Esgotado")
    @Query(value = "select * from produto order by destaque desc, codigo", nativeQuery = true)
    List<Produto> carregarVitrine();

    @Query(value = "select * from produto where lower(nome) like lower(:termo) "
            + " or lower(descritivo) like lower(:termo) order by destaque desc, codigo", nativeQuery = true)
    List<Produto> fazerBusca(String termo);
}
