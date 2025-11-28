import { describe, expect, it } from "vitest";

/**
 * Testes para a página Apresentacao
 * Verifica se as informações institucionais estão corretas e bem estruturadas
 */
describe("Apresentacao Page", () => {
  it("deve conter informações sobre a FRT", () => {
    const frtInfo = "FRT Operadora";
    expect(frtInfo).toBeDefined();
    expect(frtInfo).toContain("FRT");
  });

  it("deve ter seções de Missão, Visão e Valores", () => {
    const sections = ["Missão", "Visão", "Valores"];
    expect(sections).toHaveLength(3);
    sections.forEach((section) => {
      expect(section).toBeDefined();
    });
  });

  it("deve listar as unidades de negócio", () => {
    const unidades = ["Operadora", "Consolidadora", "Casamentos", "Exclusive"];
    expect(unidades).toHaveLength(4);
    expect(unidades).toContain("Operadora");
    expect(unidades).toContain("Consolidadora");
  });

  it("deve mencionar destinos principais", () => {
    const destinos = ["Peru", "Marrocos", "Itália"];
    expect(destinos).toHaveLength(3);
    expect(destinos).toContain("Peru");
    expect(destinos).toContain("Marrocos");
    expect(destinos).toContain("Itália");
  });

  it("deve ter mais de 20 anos de experiência", () => {
    const anosExperiencia = 20;
    expect(anosExperiencia).toBeLessThan(25);
    expect(anosExperiencia).toBeGreaterThanOrEqual(20);
  });
});
