package br.com.lojabonecas.api.auth;

public final class CpfValidator {
    private CpfValidator() {}
    public static String normalizar(String cpf) { return cpf == null ? "" : cpf.replaceAll("\\D", ""); }
    public static boolean valido(String cpf) {
        return normalizar(cpf).length() == 11;
    }
}
