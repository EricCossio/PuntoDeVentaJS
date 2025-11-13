import { z } from "zod";

export const productoVendidoSchema = z.object({
  productoId: z.string().min(1, "El ID del producto es obligatorio"),
  refModel: z.string().default("Product"),
  nombre: z.string().min(1, "El nombre del producto es obligatorio"),
  marca: z.string().min(1, "La marca es obligatoria"),
  precio: z.number().min(0, "El precio debe ser mayor o igual a 0"),
  cantidad: z.number().min(1, "La cantidad mínima es 1")
});

export const ventaSchema = z.object({
  total: z.number().min(0, "El total debe ser mayor o igual a 0"),
  productos: z.array(productoVendidoSchema).nonempty("Debe incluir al menos un producto"),
  metodoPago: z.enum(["Efectivo", "Transferencia"], {
    message: "El método de pago debe ser 'Efectivo' o 'Transferencia'"
  })
});

export const ventaUpdateSchema = ventaSchema.partial();
