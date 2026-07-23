export interface SelectedTicket {
  type: string;
  quantity: number;
  price: number;
}

export interface Attendee {
  name: string;
  email: string;
  phone: string;
}

export interface Booking {
  id?: string;
  userId: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  tickets: SelectedTicket[];
  attendees: Attendee[];
  totalAmount: number;
  status: 'confirmed' | 'cancelled';
  bookingDate: string;
  referenceNumber: string;
}
