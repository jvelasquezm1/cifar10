import { useState } from "react";
import type { ApiResponse } from "../types";
import { API_URL } from "../utils/constants";

export const useImageClassification = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const classifyImage = async (file: File) => {
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      const data: ApiResponse = await response.json();

      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || "Error en la predicción");
      }
    } catch (err) {
      setError(
        `Error de conexión. Asegúrate de que la API esté corriendo ${err}`
      );
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return {
    loading,
    result,
    error,
    classifyImage,
    reset,
  };
};
