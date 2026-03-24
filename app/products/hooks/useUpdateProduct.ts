"use client";

import { useState } from "react";
import {
  PostProductRequest,
  PostProductResponse,
} from "../interfaces/postproduct.interface";
import { updateProduct } from "../services/getproduct.service";

export function useUpdateProduct() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const editProduct = async (
    id: number,
    data: PostProductRequest,
  ): Promise<PostProductResponse> => {
    setLoading(true);
    setError(null);

    try {
      const updatedProduct = await updateProduct(id, data);
      return updatedProduct;
    } catch (err) {
      setError("No se pudo actualizar el producto");
      throw err;
    } finally {
      setLoading(false);
    }
  };
  return {
    editProduct,
    loading,
    error,
  };
}
