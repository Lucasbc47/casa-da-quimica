package com.ads.loja.config;

import com.ads.loja.model.Produto;
import com.ads.loja.repository.ProdutoRepository;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

// Cadastra os produtos da loja na primeira vez que o banco sobe vazio.
// As fotos ficam no front em public/produtos/{codigo}.jpg, na mesma ordem.
@Component
public class CargaInicial implements CommandLineRunner {

    private final ProdutoRepository produtos;

    public CargaInicial(ProdutoRepository produtos) {
        this.produtos = produtos;
    }

    @Override
    public void run(String... args) {
        if (produtos.count() > 0) {
            return;
        }
        produtos.saveAll(List.of(
                produto("Bq", "Béquer de Vidro 500ml",
                        "Vidro borossilicato resistente ao calor. Graduado, porque na química tudo é medido com precisão.",
                        39.9, 0, 30, 1),
                produto("Er", "Frasco Erlenmeyer 250ml",
                        "O clássico frasco cônico. Mistura sem derramar, até nas aulas mais agitadas.",
                        34.9, 29.9, 25, 0),
                produto("Jl", "Jaleco Branco Profissional",
                        "Jaleco de algodão com bolsos. Transmite autoridade instantânea em qualquer sala de aula.",
                        89.9, 0, 15, 1),
                produto("Op", "Óculos de Proteção",
                        "Lente de policarbonato antiembaçante. Segurança em primeiro lugar, sempre.",
                        24.9, 19.9, 40, 0),
                produto("Lv", "Luvas Nitrílicas (100 un)",
                        "Caixa com 100 luvas descartáveis sem pó. Não deixe digitais... de reagente na bancada.",
                        49.9, 39.9, 50, 0),
                produto("Mg", "Máscara de Gás Respiratória",
                        "Máscara facial com filtro duplo. Para quando a experiência começa a cheirar estranho.",
                        159.9, 0, 8, 1),
                produto("Te", "Kit Tubos de Ensaio (12 un)",
                        "Doze tubos de vidro com suporte de madeira. Perfeitos para testes de cor e reações.",
                        29.9, 0, 35, 0),
                produto("Bb", "Bico de Bunsen",
                        "Queimador a gás com regulagem de chama. Aquecimento controlado, sem surpresas.",
                        79.9, 69.9, 12, 0),
                produto("Tp", "Pôster Tabela Periódica",
                        "Pôster 90x60cm para a sala de aula. Os alunos podem até não prestar atenção, mas a tabela está lá.",
                        19.9, 0, 60, 0),
                produto("Cc", "Calculadora Científica",
                        "Calcula massa molar, estequiometria e até o troco do lanche. Esgotada, todo mundo quis.",
                        64.9, 0, 0, 0),
                produto("Cn", "Caneca de Porcelana 350ml",
                        "Simples e resistente. Para o café antes da aula das 7h.",
                        34.9, 0, 45, 0),
                produto("Tr", "Trailer Usado (Seminovo)",
                        "Motorhome com muita história e pouca quilometragem. Ideal para acampar no deserto. Cheiro incluso sem custo adicional.",
                        18000, 14999.9, 1, 1)
        ));
    }

    private static Produto produto(String simbolo, String nome, String descritivo,
            double valor, double valorPromo, int quantidade, int destaque) {
        Produto p = new Produto();
        p.setSimbolo(simbolo);
        p.setNome(nome);
        p.setDescritivo(descritivo);
        p.setValor(valor);
        p.setValorPromo(valorPromo);
        p.setQuantidade(quantidade);
        p.setDestaque(destaque);
        return p;
    }
}
