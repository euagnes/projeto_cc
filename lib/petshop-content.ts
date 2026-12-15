export const petshop = {
  name: "Patinhas Pet Shop",
  tagline: "Carinho e cuidado para quem você mais ama",
  description:
    "Banho, tosa, veterinário e tudo o que seu pet precisa, num só lugar e com muito amor.",
  whatsapp: "5511999999999",
  phone: "(11) 99999-9999",
  address: "Rua dos Bichinhos, 123 — São Paulo, SP",
  hours: ["Seg a Sex: 8h às 19h", "Sábado: 8h às 14h"],
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
} as const;

export const navLinks = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
] as const;

export const services = [
  { icon: "🛁", title: "Banho & Tosa", description: "Produtos hipoalergênicos e profissionais carinhosos para deixar seu pet cheiroso." },
  { icon: "🩺", title: "Veterinário", description: "Consultas, vacinas e check-ups com veterinários experientes." },
  { icon: "🏡", title: "Hotelzinho", description: "Hospedagem segura e divertida enquanto você viaja tranquilo." },
  { icon: "🦴", title: "Rações & Acessórios", description: "As melhores marcas de ração, brinquedos e acessórios." },
] as const;

export const stats = [
  { value: "+10", label: "anos de experiência" },
  { value: "+5 mil", label: "pets atendidos" },
  { value: "4,9★", label: "avaliação dos clientes" },
] as const;

export const testimonials = [
  { name: "Mariana S.", pet: "tutora do Thor", quote: "O Thor volta do banho sempre feliz e cheiroso. Equipe incrível!" },
  { name: "Carlos R.", pet: "tutor da Mel", quote: "Deixei a Mel no hotelzinho e recebi fotos todos os dias. Super recomendo." },
  { name: "Juliana P.", pet: "tutora do Bento", quote: "Atendimento veterinário atencioso e preço justo. Virei cliente fiel." },
] as const;

export function whatsappLink(message = "Olá! Gostaria de agendar um horário.") {
  return `https://wa.me/${petshop.whatsapp}?text=${encodeURIComponent(message)}`;
}
