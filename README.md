# Equivalência entre o Diagrama de Blocos e o Código JavaScript

Este repositório contém os apontamentos e guias práticos da disciplina de **Pensamento Computacional e Linguagem de Programação Visual** do Curso de Graduação em Sistemas para Internet, da Universidade Tecnológica Federal do Paraná (UTFPR) - Campus Guarapuava.

O foco principal é a transição da lógica visual (diagramas de blocos) para o código em JavaScript, com forte ênfase na configuração do ambiente e nas técnicas de depuração (debugging).

---

## 🚀 Estrutura e Configuração do Projeto JavaScript

Siga os passos abaixo para inicializar a estrutura de diretórios e o ambiente de desenvolvimento de um projeto Node.js moderno: 

---

## 🐛 Teste de Mesa

O equivalente ao Teste de Mesa é o Debugger. O VS Code oferece uma excelente ferramenta integrada para depuração passo a passo.

**Benefícios:**
* Permite pausar a execução do código.
* Permite ver o valor das variáveis em tempo real.
* Ajuda a comparar o código com o teste de mesa.
* Facilita entender a execução e achar erros de lógica.

> ⚠️ **Atenção:** O debugger não é uma ferramenta para testar a aplicação. Sua finalidade é auxiliar na identificação e análise de erros durante a execução. Para realizar testes automatizados, utilize ferramentas como o `node:test` (Node Test Runner) ou o **Jest**.
> 
> **Documentação Oficial do VS Code:** [code.visualstudio.com/docs/debugtest/debugging](https://code.visualstudio.com/docs/debugtest/debugging)

---

## ⚙️ Executando o código com o Debugger

Para depurar o código diretamente no VS Code:

1. Selecione o arquivo que deseja testar.
2. No VSCode vá em **Run and Debugger** (menu lateral).
3. No **Launch Program**, adicione a seguinte configuração para o Debugger (no ficheiro `launch.json`):
   ```json
   "console": "integratedTerminal"
