package br.com.lojabonecas.api.auth;

public final class CpfValidator {
    private CpfValidator() {}
    public static String normalizar(String cpf) { return cpf == null ? "" : cpf.replaceAll("\\D", ""); }
    public static boolean valido(String cpf) {
        String n = normalizar(cpf);
        if (n.length() != 11 || n.chars().distinct().count() == 1) return false;
        for (int digito = 9; digito <= 10; digito++) {
            int soma = 0;
            for (int i = 0; i < digito; i++) soma += (n.charAt(i) - '0') * ((digito + 1) - i);
            int verificador = (soma * 10) % 11;
            if (verificador == 10) verificador = 0;
            if (verificador != n.charAt(digito) - '0') return false;
        }
        return true;
    }
}
