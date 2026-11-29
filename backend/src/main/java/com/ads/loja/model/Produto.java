package com.ads.loja.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Produto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int codigo;
    // Sigla de "elemento químico" mostrada no card (ex.: Bq = Béquer)
    private String simbolo;
    private String nome;
    @Column(length = 500)
    private String descritivo;
    private double valor;
    private double valorPromo;
    // Quantidade em estoque
    private int quantidade;
    private int destaque;

    public int getCodigo() {
        return codigo;
    }

    public void setCodigo(int codigo) {
        this.codigo = codigo;
    }

    public String getSimbolo() {
        return simbolo;
    }

    public void setSimbolo(String simbolo) {
        this.simbolo = simbolo;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getDescritivo() {
        return descritivo;
    }

    public void setDescritivo(String descritivo) {
        this.descritivo = descritivo;
    }

    public double getValor() {
        return valor;
    }

    public void setValor(double valor) {
        this.valor = valor;
    }

    public double getValorPromo() {
        return valorPromo;
    }

    public void setValorPromo(double valorPromo) {
        this.valorPromo = valorPromo;
    }

    public int getQuantidade() {
        return quantidade;
    }

    public void setQuantidade(int quantidade) {
        this.quantidade = quantidade;
    }

    public int getDestaque() {
        return destaque;
    }

    public void setDestaque(int destaque) {
        this.destaque = destaque;
    }

    // Preço que o cliente paga: o promocional, se existir
    public double precoFinal() {
        return valorPromo > 0 ? valorPromo : valor;
    }
}
