import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCustomersRequest,
  getProductsByCustomerRequest,
} from "../api/customers.api";
import { createTicketRequest } from "../api/tickets.api";

type Customer = {
  nit: string;
  company_name: string;
  contact_email: string;
};

type Product = {
  product_id: string;
  nit_customer: string;
  product_name: string;
  description: string | null;
};

function CreateTicketPage() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("micro_soporte_user") || "null"
  );

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const [selectedCustomerNit, setSelectedCustomerNit] = useState("");
  const [selectedProductId, setSelectedProductId] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"INCIDENT" | "REQUEST">("INCIDENT");
  const [impact, setImpact] = useState<"LOW" | "MEDIUM" | "HIGH">("LOW");

  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCustomers() {
      try {
        setError("");
        const response = await getCustomersRequest();
        setCustomers(response.data);
      } catch (err: any) {
        setError(
          err?.response?.data?.message ||
            "No se pudieron cargar los customers."
        );
      } finally {
        setLoadingCustomers(false);
      }
    }

    loadCustomers();
  }, []);

  useEffect(() => {
    async function loadProducts() {
      if (!selectedCustomerNit) {
        setProducts([]);
        setSelectedProductId("");
        return;
      }

      try {
        setLoadingProducts(true);
        setError("");
        const response = await getProductsByCustomerRequest(selectedCustomerNit);
        setProducts(response.data);
        setSelectedProductId("");
      } catch (err: any) {
        setError(
          err?.response?.data?.message ||
            "No se pudieron cargar los productos."
        );
      } finally {
        setLoadingProducts(false);
      }
    }

    loadProducts();
  }, [selectedCustomerNit]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      await createTicketRequest({
        product_id: selectedProductId,
        subject,
        description,
        type,
        impact,
      });

      navigate("/");
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "No se pudo crear el ticket."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f5f7fb", padding: "24px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div
          style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "20px 24px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
            marginBottom: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 style={{ margin: 0 }}>Crear Ticket</h1>
            <p style={{ margin: "8px 0 0", color: "#666" }}>
              Usuario: {user?.full_name} | Rol: {user?.role}
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            style={{
              padding: "10px 14px",
              borderRadius: "10px",
              border: "1px solid #d0d7de",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            Volver al dashboard
          </button>
        </div>

        <div
          style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "24px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          }}
        >
          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "16px",
                marginBottom: "16px",
              }}
            >
              <div>
                <label style={{ display: "block", marginBottom: "8px" }}>
                  Customer
                </label>
                <select
                  value={selectedCustomerNit}
                  onChange={(e) => setSelectedCustomerNit(e.target.value)}
                  disabled={loadingCustomers}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #d0d7de",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="">Selecciona un customer</option>
                  {customers.map((customer) => (
                    <option key={customer.nit} value={customer.nit}>
                      {customer.company_name} ({customer.nit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "8px" }}>
                  Product
                </label>
                <select
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  disabled={!selectedCustomerNit || loadingProducts}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #d0d7de",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="">Selecciona un producto</option>
                  {products.map((product) => (
                    <option key={product.product_id} value={product.product_id}>
                      {product.product_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "8px" }}>
                Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Ej. Sin acceso a internet"
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid #d0d7de",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", marginBottom: "8px" }}>
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Describe el problema o solicitud"
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid #d0d7de",
                  boxSizing: "border-box",
                  resize: "vertical",
                }}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
                marginBottom: "16px",
              }}
            >
              <div>
                <label style={{ display: "block", marginBottom: "8px" }}>
                  Type
                </label>
                <select
                  value={type}
                  onChange={(e) =>
                    setType(e.target.value as "INCIDENT" | "REQUEST")
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #d0d7de",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="INCIDENT">INCIDENT</option>
                  <option value="REQUEST">REQUEST</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "8px" }}>
                  Impact
                </label>
                <select
                  value={impact}
                  onChange={(e) =>
                    setImpact(e.target.value as "LOW" | "MEDIUM" | "HIGH")
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid #d0d7de",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                </select>
              </div>
            </div>

            {error && (
              <div
                style={{
                  marginBottom: "16px",
                  background: "#fde8e8",
                  color: "#b42318",
                  padding: "12px",
                  borderRadius: "10px",
                  fontSize: "14px",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={
                saving ||
                !selectedCustomerNit ||
                !selectedProductId ||
                !subject.trim()
              }
              style={{
                padding: "12px 18px",
                border: "none",
                borderRadius: "10px",
                background: "#2563eb",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              {saving ? "Guardando..." : "Crear ticket"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateTicketPage;