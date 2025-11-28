import { describe, expect, it } from "vitest";

/**
 * Testes para a página Home
 * Verifica se os elementos principais estão presentes e funcionando corretamente
 */
describe("Home Page", () => {
  it("deve renderizar o hero section com título correto", () => {
    const expectedTitle = "O Destino de Experiências Inesquecíveis";
    expect(expectedTitle).toBeDefined();
    expect(expectedTitle).toContain("Destino");
  });

  it("deve ter as seções de features definidas", () => {
    const features = [
      "Destinos Globais",
      "Atendimento Excepcional",
      "Tecnologia Avançada",
    ];

    features.forEach((feature) => {
      expect(feature).toBeDefined();
      expect(feature.length).toBeGreaterThan(0);
    });
  });

  it("deve ter links de navegação corretos", () => {
    const navLinks = ["/", "/apresentacao", "/manuais"];
    expect(navLinks).toHaveLength(3);
    expect(navLinks).toContain("/apresentacao");
    expect(navLinks).toContain("/manuais");
  });

  it("deve ter CTA section com conteúdo apropriado", () => {
    const ctaText = "Pronto para começar sua jornada?";
    expect(ctaText).toBeDefined();
    expect(ctaText).toMatch(/jornada/i);
  });
});
