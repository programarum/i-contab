import { loginSchema, registerSchema } from "@/lib/validations/auth";

describe("Auth Validations", () => {
  describe("loginSchema", () => {
    it("should validate correct credentials", () => {
      const result = loginSchema.safeParse({
        email: "test@example.com",
        password: "Password123",
      });
      expect(result.success).toBe(true);
    });

    it("should reject invalid email", () => {
      const result = loginSchema.safeParse({
        email: "invalid-email",
        password: "Password123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Email inválido");
      }
    });

    it("should reject empty email", () => {
      const result = loginSchema.safeParse({
        email: "",
        password: "Password123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("El email es requerido");
      }
    });

    it("should reject short password", () => {
      const result = loginSchema.safeParse({
        email: "test@example.com",
        password: "12345",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          "La contraseña debe tener al menos 6 caracteres"
        );
      }
    });

    it("should reject empty password", () => {
      const result = loginSchema.safeParse({
        email: "test@example.com",
        password: "",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          "La contraseña es requerida"
        );
      }
    });
  });

  describe("registerSchema", () => {
    it("should validate correct registration data", () => {
      const result = registerSchema.safeParse({
        name: "Juan Pérez",
        email: "juan@example.com",
        password: "Password123",
        confirmPassword: "Password123",
      });
      expect(result.success).toBe(true);
    });

    it("should reject short name", () => {
      const result = registerSchema.safeParse({
        name: "J",
        email: "juan@example.com",
        password: "Password123",
        confirmPassword: "Password123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          "El nombre debe tener al menos 2 caracteres"
        );
      }
    });

    it("should reject mismatched passwords", () => {
      const result = registerSchema.safeParse({
        name: "Juan Pérez",
        email: "juan@example.com",
        password: "Password123",
        confirmPassword: "Password456",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe(
          "Las contraseñas no coinciden"
        );
      }
    });

    it("should reject password without uppercase", () => {
      const result = registerSchema.safeParse({
        name: "Juan Pérez",
        email: "juan@example.com",
        password: "password123",
        confirmPassword: "password123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain(
          "La contraseña debe contener"
        );
      }
    });

    it("should reject password without lowercase", () => {
      const result = registerSchema.safeParse({
        name: "Juan Pérez",
        email: "juan@example.com",
        password: "PASSWORD123",
        confirmPassword: "PASSWORD123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain(
          "La contraseña debe contener"
        );
      }
    });

    it("should reject password without number", () => {
      const result = registerSchema.safeParse({
        name: "Juan Pérez",
        email: "juan@example.com",
        password: "PasswordABC",
        confirmPassword: "PasswordABC",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain(
          "La contraseña debe contener"
        );
      }
    });
  });
});
