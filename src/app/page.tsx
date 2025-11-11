"use client";

import React, { useState } from "react";
import Swal from "sweetalert2";
import { Switch } from "@headlessui/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Button from "@/app/components/ui/Button";
import { sum } from "@/app/lib/sum";
import { average } from "@/app/lib/average";

export default function Home() {
  const [isEnabled, setIsEnabled] = useState(true);

  // Maneja el cambio del switch
  const handleToggle = () => {
    setIsEnabled(!isEnabled);

    // Notificación con color azul informativo
    toast.info(isEnabled ? "Botón deshabilitado" : "Botón habilitado", {
      position: "top-center",
      autoClose: 2000,
    });
  };

  // Acción principal del botón
  const handleClick = () => {
    const resultadoSuma = sum(2, 3);
    const resultadoPromedio = average([2, 4, 6]);

    Swal.fire({
      title: "Resultados",
      html: `
        <div style="text-align: left; font-size: 16px;">
          <p><b>Suma:</b> ${resultadoSuma}</p>
          <p><b>Promedio:</b> ${resultadoPromedio}</p>
        </div>
      `,
      icon: "success",
      confirmButtonText: "Ok",
      confirmButtonColor: "#9C7BF6", // morado claro
      background: "#fff",
      color: "#333",
    });
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
        textAlign: "center",
        backgroundColor: "#f8f8ff",
        padding: "2rem",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "2.5rem",
          boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <h1
          style={{
            fontSize: "2rem",
            marginBottom: "0.5rem",
            color: "#333",
            fontWeight: "600",
          }}
        >
          Testing unitario
        </h1>
        <p style={{ marginBottom: "1.5rem", color: "#555" }}>
          Switch para habilitar o deshabilitar el botón
        </p>

        {/* Switch y botón en la misma línea */}
        <div
          style={{
            marginBottom: "2rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <Switch
            checked={isEnabled}
            onChange={handleToggle}
            className={`${
              isEnabled ? "bg-[#9C7BF6]" : "bg-gray-300"
            } relative inline-flex h-6 w-12 items-center rounded-full transition-colors duration-200`}
          >
            <span
              className={`${
                isEnabled ? "translate-x-7" : "translate-x-1"
              } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
            />
          </Switch>

          <Button
            label="Probar funciones"
            onClick={handleClick}
            disabled={!isEnabled}
          />
        </div>
      </div>

      {/* Contenedor Toastify */}
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        theme="ligth"
        toastStyle={{
          color: "#333",
        }}
      />
    </main>
  );
}