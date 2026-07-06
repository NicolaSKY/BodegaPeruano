import { useMemo, useState } from "react";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import SalesPage from "./pages/SalesPage";
import InventoryPage from "./pages/InventoryPage";
import ReportsPage from "./pages/ReportsPage";

const initialProducts = [
  {
    id: 1,
    name: "Arroz Costeño 5kg",
    category: "Abarrotes",
    provider: "Distribuidora Lima",
    purchasePrice: 18.5,
    salePrice: 22,
    stock: 20,
    minStock: 6,
  },
  {
    id: 2,
    name: "Aceite Primor 1L",
    category: "Abarrotes",
    provider: "Alicorp",
    purchasePrice: 8.2,
    salePrice: 10.5,
    stock: 10,
    minStock: 4,
  },
  {
    id: 3,
    name: "Leche Gloria",
    category: "Lácteos",
    provider: "Gloria",
    purchasePrice: 3.2,
    salePrice: 4.5,
    stock: 8,
    minStock: 5,
  },
  {
    id: 4,
    name: "Galletas Oreo",
    category: "Snacks",
    provider: "Mondelez",
    purchasePrice: 1.2,
    salePrice: 2,
    stock: 25,
    minStock: 8,
  },
  {
    id: 5,
    name: "Inca Kola 500ml",
    category: "Bebidas",
    provider: "Coca-Cola",
    purchasePrice: 2.1,
    salePrice: 3.5,
    stock: 15,
    minStock: 6,
  },
];

const initialSales = [
  {
    id: "V-001",
    productId: 5,
    productName: "Inca Kola 500ml",
    customer: "Cliente general",
    quantity: 2,
    unitPrice: 3.5,
    total: 7,
    method: "Yape",
    time: "09:12 AM",
  },
  {
    id: "V-002",
    productId: 2,
    productName: "Aceite Primor 1L",
    customer: "María López",
    quantity: 1,
    unitPrice: 10.5,
    total: 10.5,
    method: "Efectivo",
    time: "10:05 AM",
  },
];

const initialMovements = [
  {
    id: "M-001",
    productId: 1,
    productName: "Arroz Costeño 5kg",
    type: "Entrada",
    quantity: 10,
    date: "05/07/2026",
    note: "Reposición semanal del proveedor",
  },
  {
    id: "M-002",
    productId: 3,
    productName: "Leche Gloria",
    type: "Salida",
    quantity: 2,
    date: "05/07/2026",
    note: "Ajuste manual inicial",
  },
];

function getCurrentDate() {
  return new Intl.DateTimeFormat("es-PE").format(new Date());
}

function getCurrentTime() {
  return new Intl.DateTimeFormat("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState(initialSales);
  const [movements, setMovements] = useState(initialMovements);

  const handleLogin = ({ email }) => {
    const safeEmail = email?.trim() || "demo@bodega.com";
    const safeName = safeEmail.includes("@")
      ? safeEmail.split("@")[0]
      : safeEmail;

    const demoUser = {
      id: 1,
      name: safeName || "Usuario",
      email: safeEmail,
      role: "admin",
    };

    setCurrentUser(demoUser);
    setCurrentPage("dashboard");

    return {
      ok: true,
      message: "Acceso correcto.",
    };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage("dashboard");
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const addProduct = (newProduct) => {
    setProducts((prev) => [
      {
        id: prev.length ? Math.max(...prev.map((item) => item.id)) + 1 : 1,
        ...newProduct,
      },
      ...prev,
    ]);
  };

  const deleteProduct = (productId) => {
    const parsedId = Number(productId);

    setProducts((prev) => prev.filter((product) => product.id !== parsedId));
    setSales((prev) => prev.filter((sale) => sale.productId !== parsedId));
    setMovements((prev) =>
      prev.filter((movement) => movement.productId !== parsedId)
    );
  };

  const registerSale = ({ productId, quantity, customer, method }) => {
    const parsedProductId = Number(productId);
    const parsedQuantity = Number(quantity);

    const product = products.find((item) => item.id === parsedProductId);

    if (!product) {
      return {
        ok: false,
        message: "El producto seleccionado no existe.",
      };
    }

    if (parsedQuantity <= 0) {
      return {
        ok: false,
        message: "La cantidad debe ser mayor a 0.",
      };
    }

    if (parsedQuantity > product.stock) {
      return {
        ok: false,
        message: "Stock insuficiente para registrar la venta.",
      };
    }

    const newSale = {
      id: `V-${String(sales.length + 1).padStart(3, "0")}`,
      productId: product.id,
      productName: product.name,
      customer: customer?.trim() || "Cliente general",
      quantity: parsedQuantity,
      unitPrice: product.salePrice,
      total: Number((parsedQuantity * product.salePrice).toFixed(2)),
      method,
      time: getCurrentTime(),
    };

    setSales((prev) => [newSale, ...prev]);

    setProducts((prev) =>
      prev.map((item) =>
        item.id === product.id
          ? { ...item, stock: item.stock - parsedQuantity }
          : item
      )
    );

    setMovements((prev) => [
      {
        id: `M-${String(prev.length + 1).padStart(3, "0")}`,
        productId: product.id,
        productName: product.name,
        type: "Salida",
        quantity: parsedQuantity,
        date: getCurrentDate(),
        note: `Venta registrada - Pago: ${method}`,
      },
      ...prev,
    ]);

    return {
      ok: true,
      message: "Venta registrada correctamente.",
    };
  };

  const registerMovement = ({ productId, type, quantity, note }) => {
    const parsedProductId = Number(productId);
    const parsedQuantity = Number(quantity);

    const product = products.find((item) => item.id === parsedProductId);

    if (!product) {
      return {
        ok: false,
        message: "El producto seleccionado no existe.",
      };
    }

    if (parsedQuantity <= 0) {
      return {
        ok: false,
        message: "La cantidad debe ser mayor a 0.",
      };
    }

    if (type === "Salida" && parsedQuantity > product.stock) {
      return {
        ok: false,
        message: "No hay stock suficiente para registrar la salida.",
      };
    }

    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== product.id) return item;

        return {
          ...item,
          stock:
            type === "Entrada"
              ? item.stock + parsedQuantity
              : item.stock - parsedQuantity,
        };
      })
    );

    setMovements((prev) => [
      {
        id: `M-${String(prev.length + 1).padStart(3, "0")}`,
        productId: product.id,
        productName: product.name,
        type,
        quantity: parsedQuantity,
        date: getCurrentDate(),
        note: note?.trim() || "Sin observación",
      },
      ...prev,
    ]);

    return {
      ok: true,
      message: `Movimiento de ${type.toLowerCase()} registrado correctamente.`,
    };
  };

  const dashboardData = useMemo(() => {
    const lowStockProducts = products.filter(
      (product) => product.stock <= product.minStock
    );

    return {
      totalSalesAmount: sales.reduce((acc, sale) => acc + sale.total, 0),
      totalProductsSold: sales.reduce((acc, sale) => acc + sale.quantity, 0),
      inventoryValue: products.reduce(
        (acc, product) => acc + product.stock * product.purchasePrice,
        0
      ),
      lowStockProducts,
    };
  }, [products, sales]);

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  switch (currentPage) {
    case "products":
      return (
        <ProductsPage
          user={currentUser}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          products={products}
          addProduct={addProduct}
          deleteProduct={deleteProduct}
        />
      );
    
    case "reports":
      return (
        <ReportsPage
          user={currentUser}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          products={products}
          sales={sales}
          movements={movements}
        />
      );

    case "sales":
      return (
        <SalesPage
          user={currentUser}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          products={products}
          sales={sales}
          registerSale={registerSale}
        />
      );

    case "inventory":
      return (
        <InventoryPage
          user={currentUser}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          products={products}
          movements={movements}
          registerMovement={registerMovement}
        />
      );

    case "dashboard":
    default:
      return (
        <DashboardPage
          user={currentUser}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          products={products}
          sales={sales}
          movements={movements}
          dashboardData={dashboardData}
        />
      );
  }
}

export default App;