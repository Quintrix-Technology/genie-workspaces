import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Minus,
  X,
  Menu,
  Check,
  CheckCircle2,
  ArrowRight,
  Filter,
  BarChart3,
  Download,
  Calendar,
  Clock,
  Users,
  Settings,
  Trash2,
  Edit,
  Send,
  Globe,
  Star,
  Heart,
  ShieldCheck,
  Layers,
  ShoppingBag,
} from "lucide-react";

type Dish = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
};

type CartItem = {
  dishId: string;
  quantity: number;
};

type Order = {
  id: string;
  items: { dishId: string; quantity: number }[];
  total: number;
  date: string;
  contact: { name: string; phone: string; email: string };
};

type Reservation = {
  id: string;
  date: string;
  time: string;
  guests: number;
};

const MENU_KEY = "bellaPasta_menu";
const CART_KEY = "bellaPasta_cart";
const ORDERS_KEY = "bellaPasta_orders";
const RESERVATIONS_KEY = "bellaPasta_reservations";

const seedMenu: Dish[] = [
  {
    id: "1",
    name: "Spaghetti Carbonara",
    category: "Pasta",
    description: "Classic Roman pasta with eggs, cheese, pancetta, and pepper.",
    price: 12.99,
    image: "",
    tags: ["dairy"],
  },
  {
    id: "2",
    name: "Tagliatelle al Pesto",
    category: "Pasta",
    description: "Fresh tagliatelle tossed in basil pesto sauce.",
    price: 11.5,
    image: "",
    tags: ["vegetarian"],
  },
  {
    id: "3",
    name: "Rigatoni Bolognese",
    category: "Pasta",
    description: "Hearty rigatoni with slow‑cooked meat sauce.",
    price: 13.75,
    image: "",
    tags: [],
  },
  {
    id: "4",
    name: "Penne Arrabbiata",
    category: "Pasta",
    description: "Spicy tomato sauce with garlic and chili flakes.",
    price: 10.99,
    image: "",
    tags: ["vegetarian"],
  },
  {
    id: "5",
    name: "Fusilli Primavera",
    category: "Pasta",
    description: "Fusilli with fresh spring vegetables.",
    price: 11.25,
    image: "",
    tags: ["vegetarian"],
  },
  {
    id: "6",
    name: "Gnocchi al Gorgonzola",
    category: "Pasta",
    description: "Soft potato gnocchi in creamy gorgonzola sauce.",
    price: 12.5,
    image: "",
    tags: ["gluten-free"],
  },
];

export default function App() {
  const [currentTab, setCurrentTab] = useState<
    "menu" | "cart" | "reservations" | "account"
  >("menu");
  const [showDrawer, setShowDrawer] = useState(false);
  const [menu, setMenu] = useState<Dish[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [adminMode, setAdminMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [newDish, setNewDish] = useState<Partial<Dish>>({});
  const [editingDishId, setEditingDishId] = useState<string | null>(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const storedMenu = localStorage.getItem(MENU_KEY);
      setMenu(storedMenu ? JSON.parse(storedMenu) : seedMenu);
      const storedCart = localStorage.getItem(CART_KEY);
      setCart(storedCart ? JSON.parse(storedCart) : []);
      const storedOrders = localStorage.getItem(ORDERS_KEY);
      setOrders(storedOrders ? JSON.parse(storedOrders) : []);
      const storedReservations = localStorage.getItem(RESERVATIONS_KEY);
      setReservations(storedReservations ? JSON.parse(storedReservations) : []);
    } catch {
      setMenu(seedMenu);
    }
  }, []);

  // Persist changes
  useEffect(() => {
    try {
      localStorage.setItem(MENU_KEY, JSON.stringify(menu));
    } catch {}
  }, [menu]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
    } catch {}
  }, [reservations]);

  const addToCart = (dishId: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.dishId === dishId);
      if (existing) {
        return prev.map((i) =>
          i.dishId === dishId ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prev, { dishId, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (dishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.dishId === dishId
            ? { ...i, quantity: Math.max(i.quantity + delta, 1) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeFromCart = (dishId: string) => {
    setCart((prev) => prev.filter((i) => i.dishId !== dishId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (contact: { name: string; phone: string; email: string }) => {
    const orderItems = cart.map((ci) => ({
      dishId: ci.dishId,
      quantity: ci.quantity,
    }));
    const total = cart.reduce((sum, ci) => {
      const dish = menu.find((d) => d.id === ci.dishId);
      return sum + (dish?.price ?? 0) * ci.quantity;
    }, 0);
    const newOrder: Order = {
      id: Date.now().toString(),
      items: orderItems,
      total,
      date: new Date().toISOString(),
      contact,
    };
    setOrders((prev) => [...prev, newOrder]);
    clearCart();
  };

  const addReservation = (date: string, time: string, guests: number) => {
    const newRes: Reservation = {
      id: Date.now().toString(),
      date,
      time,
      guests,
    };
    setReservations((prev) => [...prev, newRes]);
  };

  const deleteReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const deleteDish = (id: string) => {
    setMenu((prev) => prev.filter((d) => d.id !== id));
    setCart((prev) => prev.filter((ci) => ci.dishId !== id));
  };

  const saveDish = () => {
    if (!newDish.name || !newDish.category || !newDish.price) return;
    if (editingDishId) {
      setMenu((prev) =>
        prev.map((d) => (d.id === editingDishId ? { ...d, ...newDish } as Dish : d))
      );
      setEditingDishId(null);
    } else {
      const dish: Dish = {
        id: Date.now().toString(),
        name: newDish.name,
        category: newDish.category,
        description: newDish.description ?? "",
        price: Number(newDish.price),
        image: newDish.image ?? "",
        tags: newDish.tags?.split(",").map((t) => t.trim()) ?? [],
      };
      setMenu((prev) => [...prev, dish]);
    }
    setNewDish({});
  };

  const editDish = (dish: Dish) => {
    setEditingDishId(dish.id);
    setNewDish({
      name: dish.name,
      category: dish.category,
      description: dish.description,
      price: dish.price,
      image: dish.image,
      tags: dish.tags.join(", "),
    });
  };

  const cancelEdit = () => {
    setEditingDishId(null);
    setNewDish({});
  };

  const filteredMenu = menu.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesTag = filterTag ? d.tags.includes(filterTag) : true;
    return matchesSearch && matchesTag;
  });

  const cartTotal = cart.reduce((sum, ci) => {
    const dish = menu.find((d) => d.id === ci.dishId);
    return sum + (dish?.price ?? 0) * ci.quantity;
  }, 0);

  const totalReservations = reservations.length;
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const avgOrderValue = orders.length ? totalSales / orders.length : 0;

  const exportCSV = () => {
    const headers = ["Order ID", "Date", "Total", "Items"];
    const rows = orders.map((o) => [
      o.id,
      new Date(o.date).toLocaleString(),
      o.total.toFixed(2),
      o.items
        .map((i) => {
          const dish = menu.find((d) => d.id === i.dishId);
          return `${dish?.name ?? "Unknown"} x${i.quantity}`;
        })
        .join("; "),
    ]);
    const csvContent =
      [headers, ...rows].map((e) => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "orders.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#fbf7f0] text-stone-900 font-serif">
      <header className="border-b border-stone-300/80 bg-[#fbf7f0]/90 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Bella Pasta</h1>
        <nav className="hidden md:flex space-x-4">
          {["menu", "cart", "reservations", "account"].map((tab) => (
            <button
              key={tab}
              onClick={() => setCurrentTab(tab as any)}
              className={`${
                currentTab === tab
                  ? "text-amber-900 border-b-2 border-amber-900"
                  : "text-stone-700"
              } focus-visible:outline-2 focus-visible:outline-amber-800 rounded-md px-3 py-1`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
        <button
          onClick={() => setShowDrawer(!showDrawer)}
          className="md:hidden focus-visible:outline-2 focus-visible:outline-amber-800 rounded-md p-2"
          aria-label="Menu"
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile Drawer */}
      {showDrawer && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowDrawer(false)} />
      )}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-[#fbf7f0] shadow-md z-50 transform ${
          showDrawer ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-200 ease-in-out`}
      >
        <nav className="flex flex-col p-4 space-y-2">
          {["menu", "cart", "reservations", "account"].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setCurrentTab(tab as any);
                setShowDrawer(false);
              }}
              className={`${
                currentTab === tab
                  ? "text-amber-900 border-l-4 border-amber-900 pl-2"
                  : "text-stone-700 pl-2"
              } focus-visible:outline-2 focus-visible:outline-amber-800 rounded-md py-1 text-left`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </aside>

      <main className="p-6 space-y-6">
        {/* Menu Tab */}
        {currentTab === "menu" && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Menu</h2>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Search size={20} />
                <input
                  type="text"
                  placeholder="Search dishes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-[#f4eee4] border border-stone-300 text-stone-900 rounded-lg px-3 py-1 focus:border-amber-800 w-full md:w-64"
                />
              </div>
              <div className="flex items-center space-x-2 mt-2 md:mt-0">
                <Filter size={20} />
                <select
                  value={filterTag ?? ""}
                  onChange={(e) =>
                    setFilterTag(e.target.value || null)
                  }
                  className="bg-[#f4eee4] border border-stone-300 text-stone-900 rounded-lg px-3 py-1 focus:border-amber-800"
                >
                  <option value="">All Tags</option>
                  {Array.from(
                    new Set(menu.flatMap((d) => d.tags))
                  ).map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => setAdminMode(!adminMode)}
                className="flex items-center space-x-1 text-sm font-medium text-amber-800 focus-visible:outline-2 focus-visible:outline-amber-800 rounded-md px-3 py-1"
              >
                <Settings size={18} />
                <span>{adminMode ? "Exit Admin" : "Admin"}</span>
              </button>
            </div>

            {adminMode && (
              <div className="mb-4 p-4 bg-[#f4eee4] border border-stone-300/80 rounded-md">
                <h3 className="font-semibold mb-2">
                  {editingDishId ? "Edit Dish" : "Add New Dish"}
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  <input
                    type="text"
                    placeholder="Name"
                    value={newDish.name ?? ""}
                    onChange={(e) =>
                      setNewDish((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="bg-[#f4eee4] border border-stone-300 rounded-lg px-3 py-1 focus:border-amber-800"
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    value={newDish.category ?? ""}
                    onChange={(e) =>
                      setNewDish((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="bg-[#f4eee4] border border-stone-300 rounded-lg px-3 py-1 focus:border-amber-800"
                  />
                  <textarea
                    placeholder="Description"
                    value={newDish.description ?? ""}
                    onChange={(e) =>
                      setNewDish((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    className="bg-[#f4eee4] border border-stone-300 rounded-lg px-3 py-1 focus:border-amber-800"
                  />
                  <input
                    type="number"
                    placeholder="Price"
                    value={newDish.price ?? ""}
                    onChange={(e) =>
                      setNewDish((prev) => ({
                        ...prev,
                        price: Number(e.target.value),
                      }))
                    }
                    className="bg-[#f4eee4] border border-stone-300 rounded-lg px-3 py-1 focus:border-amber-800"
                  />
                  <input
                    type="text"
                    placeholder="Tags (comma separated)"
                    value={newDish.tags ?? ""}
                    onChange={(e) =>
                      setNewDish((prev) => ({
                        ...prev,
                        tags: e.target.value,
                      }))
                    }
                    className="bg-[#f4eee4] border border-stone-300 rounded-lg px-3 py-1 focus:border-amber-800"
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={saveDish}
                      className="bg-amber-800 text-amber-50 font-bold rounded-lg text-xs px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-amber-800"
                    >
                      {editingDishId ? "Update" : "Add"}
                    </button>
                    {editingDishId && (
                      <button
                        onClick={cancelEdit}
                        className="bg-[#e8decb] text-stone-800 rounded-lg text-xs px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-amber-800"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMenu.map((dish) => (
                <div
                  key={dish.id}
                  className="bg-[#f4eee4] border border-stone-300/80 shadow-sm hover:shadow-md text-stone-900 p-6 transition-all rounded-md"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{dish.name}</h3>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => addToCart(dish.id)}
                        className="bg-amber-800 text-amber-50 rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-amber-800"
                        aria-label="Add to cart"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm mb-2">{dish.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">${dish.price.toFixed(2)}</span>
                    <div className="flex space-x-1">
                      {dish.tags.map((t) => (
                        <span
                          key={t}
                          className="bg-amber-900/10 text-amber-900 border border-amber-900/20 font-sans text-[10px] uppercase tracking-wider rounded-md px-1"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Cart Tab */}
        {currentTab === "cart" && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
            {cart.length === 0 ? (
              <p className="text-stone-700">Your cart is empty.</p>
            ) : (
              <div className="space-y-4">
                {cart.map((ci) => {
                  const dish = menu.find((d) => d.id === ci.dishId);
                  if (!dish) return null;
                  return (
                    <div
                      key={ci.dishId}
                      className="flex items-center justify-between bg-[#f4eee4] border border-stone-300/80 p-4 rounded-md"
                    >
                      <div>
                        <h3 className="font-semibold">{dish.name}</h3>
                        <p className="text-sm text-stone-700">
                          ${dish.price.toFixed(2)} × {ci.quantity}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(ci.dishId, -1)}
                          className="bg-[#e8decb] text-stone-800 rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-amber-800"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>
                        <span>{ci.quantity}</span>
                        <button
                          onClick={() => updateQuantity(ci.dishId, 1)}
                          className="bg-[#e8decb] text-stone-800 rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-amber-800"
                          aria-label="Increase quantity"
                        >
                          <Plus size={16} />
                        </button>
                        <button
                          onClick={() => removeFromCart(ci.dishId)}
                          className="bg-[#e8decb] text-stone-800 rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-amber-800"
                          aria-label="Remove item"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
                <div className="text-right font-semibold">
                  Total: ${cartTotal.toFixed(2)}
                </div>
                <CheckoutForm
                  onSubmit={placeOrder}
                  total={cartTotal}
                />
              </div>
            )}
          </section>
        )}

        {/* Reservations Tab */}
        {currentTab === "reservations" && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Book a Table</h2>
            <ReservationForm onSubmit={addReservation} />
            <h3 className="text-lg font-semibold mt-6 mb-2">Upcoming Reservations</h3>
            {reservations.length === 0 ? (
              <p className="text-stone-700">No reservations yet.</p>
            ) : (
              <table className="w-full table-auto border border-stone-300/80 rounded-md">
                <thead>
                  <tr className="bg-[#f4eee4]">
                    <th className="px-4 py-2 text-left">Date</th>
                    <th className="px-4 py-2 text-left">Time</th>
                    <th className="px-4 py-2 text-left">Guests</th>
                    <th className="px-4 py-2 text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((r) => (
                    <tr key={r.id} className="border-t border-stone-300/80">
                      <td className="px-4 py-2">{r.date}</td>
                      <td className="px-4 py-2">{r.time}</td>
                      <td className="px-4 py-2">{r.guests}</td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => deleteReservation(r.id)}
                          className="bg-[#e8decb] text-stone-800 rounded-lg text-xs px-3 py-1 focus-visible:outline-2 focus-visible:outline-amber-800"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}

        {/* Account Tab */}
        {currentTab === "account" && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Account & Reports</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-[#f4eee4] border border-stone-300/80 p-4 rounded-md">
                <h3 className="font-semibold mb-2">Order History</h3>
                {orders.length === 0 ? (
                  <p className="text-stone-700">No orders yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {orders.map((o) => (
                      <li key={o.id} className="border-b border-stone-300/80 pb-2">
                        <div className="flex justify-between">
                          <span>{new Date(o.date).toLocaleString()}</span>
                          <span>${o.total.toFixed(2)}</span>
                        </div>
                        <div className="text-sm text-stone-700">
                          {o.items
                            .map((i) => {
                              const dish = menu.find((d) => d.id === i.dishId);
                              return `${dish?.name ?? "Unknown"} x${i.quantity}`;
                            })
                            .join("; ")}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="bg-[#f4eee4] border border-stone-300/80 p-4 rounded-md">
                <h3 className="font-semibold mb-2">Analytics</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Sales:</span>
                    <span>${totalSales.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Reservations:</span>
                    <span>{totalReservations}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Order Value:</span>
                    <span>${avgOrderValue.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={exportCSV}
                  className="mt-4 flex items-center space-x-1 bg-amber-800 text-amber-50 rounded-lg text-xs px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-amber-800"
                >
                  <Download size={16} />
                  <span>Export Orders CSV</span>
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function CheckoutForm({
  onSubmit,
  total,
}: {
  onSubmit: (contact: { name: string; phone: string; email: string }) => void;
  total: number;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) return;
    onSubmit({ name, phone, email });
    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
      <h3 className="font-semibold">Contact Details</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-[#f4eee4] border border-stone-300 rounded-lg px-3 py-1 focus:border-amber-800"
          required
        />
        <input
          type="tel"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="bg-[#f4eee4] border border-stone-300 rounded-lg px-3 py-1 focus:border-amber-800"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-[#f4eee4] border border-stone-300 rounded-lg px-3 py-1 focus:border-amber-800"
          required
        />
      </div>
      <button
        type="submit"
        className="flex items-center space-x-1 bg-amber-800 text-amber-50 rounded-lg text-xs px-5 py-2.5 focus-visible:outline-2 focus-visible:outline-amber-800"
      >
        <Send size={16} />
        <span>Place Order (${total.toFixed(2)})</span>
      </button>
    </form>
  );
}

function ReservationForm({ onSubmit }: { onSubmit: (date: string, time: string, guests: number) => void }) {
  const [date, setDate