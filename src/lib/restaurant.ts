import churrasco from "../assets/churrasco.asset.json";
import buffet from "../assets/buffet.asset.json";
import pizza from "../assets/pizza.asset.json";
import sobremesa from "../assets/sobremesa.asset.json";

export const images = { churrasco: churrasco.url, buffet: buffet.url, pizza: pizza.url, sobremesa: sobremesa.url };
export const restaurant = {
  phone: "(19) 3291-1462",
  address: "Av. Machado de Assis, 329",
  neighborhood: "Jardim Nossa Senhora Auxiliadora · Campinas, SP",
  instagram: "https://www.instagram.com/fogaogauchotaquaral/",
  maps: "https://www.google.com/maps/search/?api=1&query=Fog%C3%A3o+Ga%C3%BAcho+Av.+Machado+de+Assis+329+Campinas",
};
export function whatsappUrl(message = "Olá! Gostaria de consultar uma reserva no Fogão Gaúcho Taquaral.") {
  return `https://wa.me/551932911462?text=${encodeURIComponent(message)}`;
}
export type Meal = "almoco" | "jantar";
export function mealDetails(meal: Meal) {
  return meal === "almoco"
    ? { title: "O almoço que abraça.", price: "49,90", hours: "Seg–sex, 11h–15h · Sáb e dom, 11h–16h", description: "Buffet à vontade, variedade de pratos quentes, saladas e aquele sabor de comida feita com carinho." }
    : { title: "Sua noite, com mais sabor.", price: "59,90", hours: "Todos os dias, 18h–23h", description: "Buffet à vontade e rodízio de pizzas para transformar o jantar em um bom encontro." };
}
export function pageHead(title: string, description: string) {
  return { meta: [
    { title: `${title} | Fogão Gaúcho Taquaral` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Fogão Gaúcho Taquaral` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] };
}
