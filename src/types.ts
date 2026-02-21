export interface Service {
  id: string;
  title: string;
  duration: string;
  price: string;
  icon: string;
  imageUrl?: string;
  description?: string;
}

export interface BookingData {
  serviceId: string;
  date: string;
  time: string;
  fullName: string;
  whatsapp: string;
}
