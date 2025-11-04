'use client'
import React, { useState } from "react";
import { Card, CardContent, Typography, TextField, Grid } from "@mui/material";

const CreditCalculator = () => {
  const [amount, setAmount] = useState("");
  const kwidPlans = [
    { cuotas: 12, valorPorMil: 83.33, gastoCredito: 15.1 },
    { cuotas: 18, valorPorMil: 55.56, gastoCredito: 15.1 },
  ];

  const handleAmountChange = (e) => {
    setAmount(e.target.value.replace(/\D/g, "")); // solo números
  };

  const calcularCuota = (plan) => {
    if (!amount) return null;
    const cuota = (amount / 1000) * plan.valorPorMil;
    const total = cuota * plan.cuotas;
    const gasto = (amount * plan.gastoCredito) / 100;
    const totalConGasto = total + gasto;

    return {
      cuota: cuota.toLocaleString("es-AR", { style: "currency", currency: "ARS" }),
      total: total.toLocaleString("es-AR", { style: "currency", currency: "ARS" }),
      gasto: gasto.toLocaleString("es-AR", { style: "currency", currency: "ARS" }),
      totalConGasto: totalConGasto.toLocaleString("es-AR", { style: "currency", currency: "ARS" }),
    };
  };

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", mt: 4, borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h5" align="center" gutterBottom>
          Línea Kwid - Financiación
        </Typography>

        <TextField
          fullWidth
          label="Monto a financiar (ARS)"
          variant="outlined"
          value={amount}
          onChange={handleAmountChange}
          sx={{ mb: 3 }}
        />

        {kwidPlans.map((plan, i) => {
          const datos = calcularCuota(plan);
          return (
            <Card key={i} sx={{ mb: 2, backgroundColor: "#f8f9fa", borderRadius: 2, boxShadow: 1 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Plan {plan.cuotas} cuotas - Tasa 0%
                </Typography>

                {datos ? (
                  <>
                    <Typography>💰 Cuota mensual: {datos.cuota}</Typography>
                    <Typography>📆 Total a pagar: {datos.total}</Typography>
                    <Typography>🧾 Gasto de crédito ({plan.gastoCredito}%): {datos.gasto}</Typography>
                    <Typography fontWeight="bold">
                      🔹 Total final: {datos.totalConGasto}
                    </Typography>
                  </>
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    Ingresá un monto para calcular las cuotas.
                  </Typography>
                )}
              </CardContent>
            </Card>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default CreditCalculator;
