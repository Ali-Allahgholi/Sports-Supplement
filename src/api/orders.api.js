import {
  USE_MOCK,
  apiRequest,
  loadMockStore,
  saveMockStore,
  mockDelay,
  formatTodayFa,
} from "./client";

const ORDERS_KEY = "asn_admin_orders_v1";

const seedOrders = () => [
  {
    id: "ORD-1405-1042",
    customerName: "محمدرضا کریمی",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    city: "تهران",
    address: "تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۴۲، واحد ۸",
    date: "۱۴۰۵/۱۰/۰۳",
    status: "pending",
    paymentMethod: "پرداخت آنلاین زرین‌پال",
    trackingCode: "",
    items: [
      {
        id: "whey-2000",
        title: "وی ایزوله ۲۰۰۰",
        size: "۱.۹۵ کیلوگرم",
        quantity: 1,
        priceNum: 3900000,
      },
      {
        id: "creatine-5000",
        title: "کراتین ۵۰۰۰",
        size: "۴۰۰ گرم",
        quantity: 1,
        priceNum: 2400000,
      },
    ],
    totalNum: 6300000,
  },
  {
    id: "ORD-1405-1041",
    customerName: "سارا احمدی",
    phone: "۰۹۳۵۱۱۱۲۲۳۳",
    city: "اصفهان",
    address: "اصفهان، خیابان چهارباغ بالا، مجتمع پارس، واحد ۱۲",
    date: "۱۴۰۵/۱۰/۰۲",
    status: "processing",
    paymentMethod: "پرداخت آنلاین زرین‌پال",
    trackingCode: "",
    items: [
      {
        id: "pre-workout-300",
        title: "پری-ورک‌اوت ۳۰۰",
        size: "۴۸۰ گرم",
        quantity: 1,
        priceNum: 2700000,
      },
      {
        id: "bcaa-8000",
        title: "بی‌سی‌ای‌ای ۸۰۰۰",
        size: "۶۰۰ گرم",
        quantity: 1,
        priceNum: 2220000,
      },
    ],
    totalNum: 4920000,
  },
  {
    id: "ORD-1405-1040",
    customerName: "امیرحسین نادری",
    phone: "۰۹۱۹۷۶۵۴۳۲۱",
    city: "مشهد",
    address: "مشهد، بلوار وکیل‌آباد، هنرستان ۱۸، پلاک ۱۵",
    date: "۱۴۰۵/۱۰/۰۱",
    status: "shipped",
    paymentMethod: "پرداخت آنلاین زرین‌پال",
    trackingCode: "۵۶۷۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴",
    items: [
      {
        id: "creatine-creapure",
        title: "کرامپور گلد آلمان",
        size: "۵۰۰ گرم",
        quantity: 2,
        priceNum: 2700000,
      },
    ],
    totalNum: 5400000,
  },
  {
    id: "ORD-1405-1039",
    customerName: "نگار رضایی",
    phone: "۰۹۱۲۸۸۸۹۹۰۰",
    city: "شیراز",
    address: "شیراز، خیابان معالی‌آباد، نبش کوچه ۷، پلاک ۱۹",
    date: "۱۴۰۵/۰۹/۲۹",
    status: "delivered",
    paymentMethod: "پرداخت آنلاین زرین‌پال",
    trackingCode: "۹۰۸۷۶۵۴۳۲۱۰۹۸۷۶۵۴۳۲۱",
    items: [
      {
        id: "casein-1800",
        title: "کازئین شبانه ۱۸۰۰",
        size: "۱.۹۲ کیلوگرم",
        quantity: 1,
        priceNum: 3600000,
      },
      {
        id: "glutamine-1000",
        title: "ال-گلوتامین ۱۰۰۰",
        size: "۵۰۰ گرم",
        quantity: 1,
        priceNum: 1800000,
      },
    ],
    totalNum: 5400000,
  },
  {
    id: "ORD-1405-1038",
    customerName: "پویا صادقی",
    phone: "۰۹۳۶۴۴۴۵۵۶۶",
    city: "تبریز",
    address: "تبریز، ولیعصر، خیابان نظامی، پلاک ۶۱",
    date: "۱۴۰۵/۰۹/۲۸",
    status: "delivered",
    paymentMethod: "کارت به کارت تاییدشده",
    trackingCode: "۱۲۳۴۵۶۷۸۹۰۱۲۳۴۵۶۷۸۹۰",
    items: [
      {
        id: "mass-gainer-4500",
        title: "مس گینر ۴۵۰۰",
        size: "۵.۶ کیلوگرم",
        quantity: 1,
        priceNum: 4140000,
      },
    ],
    totalNum: 4140000,
  },
  {
    id: "ORD-1405-1037",
    customerName: "هستی موسوی",
    phone: "۰۹۱۰۲۲۲۳۳۴۴",
    city: "کرج",
    address: "کرج، گوهردشت، فاز ۲، بلوک ۴، پلاک ۱۰",
    date: "۱۴۰۵/۰۹/۲۷",
    status: "cancelled",
    paymentMethod: "پرداخت آنلاین ناموفق",
    trackingCode: "",
    items: [
      {
        id: "electrolyte-fuel",
        title: "الکترولیت هیدرا",
        size: "۳۹۰ گرم",
        quantity: 1,
        priceNum: 1500000,
      },
    ],
    totalNum: 1500000,
  },
];

export async function getOrders() {
  if (!USE_MOCK) return apiRequest("/admin/orders");
  await mockDelay(140);
  return loadMockStore(ORDERS_KEY, seedOrders);
}

export async function createOrder(payload) {
  if (!USE_MOCK) {
    return apiRequest("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }
  await mockDelay(150);
  const orders = loadMockStore(ORDERS_KEY, seedOrders);
  const newOrder = {
    id: payload.id || `ORD-1405-${Math.floor(1043 + Math.random() * 800)}`,
    customerName: payload.customerName || "مشتری ASN",
    phone: payload.phone || "-",
    city: payload.city || "تهران",
    address: payload.address || "-",
    date: payload.date || formatTodayFa(),
    status: "pending",
    paymentMethod: payload.paymentMethod || "پرداخت آنلاین زرین‌پال",
    trackingCode: "",
    items: payload.items || [],
    totalNum: Number(payload.totalNum || 0),
  };
  const updated = [newOrder, ...orders];
  saveMockStore(ORDERS_KEY, updated);
  return newOrder;
}

export async function updateOrderStatus(id, status, trackingCode = undefined) {
  if (!USE_MOCK) {
    return apiRequest(`/admin/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status, trackingCode }),
    });
  }
  await mockDelay(160);
  const orders = loadMockStore(ORDERS_KEY, seedOrders);
  let edited = null;
  const updated = orders.map((order) => {
    if (order.id === id) {
      edited = {
        ...order,
        status,
        ...(trackingCode !== undefined ? { trackingCode } : {}),
      };
      return edited;
    }
    return order;
  });
  saveMockStore(ORDERS_KEY, updated);
  return edited;
}

export async function deleteOrder(id) {
  if (!USE_MOCK) {
    return apiRequest(`/admin/orders/${id}`, { method: "DELETE" });
  }
  await mockDelay(140);
  const orders = loadMockStore(ORDERS_KEY, seedOrders);
  saveMockStore(
    ORDERS_KEY,
    orders.filter((o) => o.id !== id)
  );
  return { deleted: true, id };
}
