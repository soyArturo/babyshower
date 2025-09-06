import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, Gift, MapPin, Send } from "lucide-react";
import Image from "next/image";

const DetailItem = ({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col items-center gap-4">
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
      <Icon className="h-8 w-8 text-primary-foreground" />
    </div>
    <div className="text-center">
      <h3 className="text-xl font-headline font-bold text-primary-foreground/90">
        {title}
      </h3>
      <p className="text-muted-foreground">{children}</p>
    </div>
  </div>
);

export default function Home() {
  // Replace with the host's actual WhatsApp number
  const whatsappNumber = "526645701664";
  const rsvpMessage = encodeURIComponent("¡Hola! Confirmo mi asistencia.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${rsvpMessage}`;

  return (
    <div className="bg-background min-h-screen font-body text-gray-800">
      <main className="container mx-auto max-w-5xl  animation-fade-in">
        {/* Welcome Screen  px-4 py-8 md:py-16 */}
        <section className="text-center mb-16 md:mb-24">
          <video controls={false} autoPlay playsInline loop>
            <source src="/Baby.mp4" type="video/mp4" />
          </video>
          {/* <div className="inline-block rounded-full bg-secondary p-4 mb-6 shadow-sm">
            <PartyPopper className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-5xl md:text-7xl font-headline text-primary-foreground/90 font-bold mb-4">
            Bienvenida dulce bebé
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground mb-4">
            Un baby shower para nuestra pequeña.
          </p>
          <p className="max-w-2xl mx-auto text-lg leading-relaxed">
            Únete a nosotros para un día mágico en el Bosque de los Cien Acres
            para celebrar la próxima llegada de nuestra dulce bebé.
          </p> */}
        </section>

        {/* Invitation Details */}
        <div className="px-4 py-8 md:py-16">
          <Card className="mb-12 md:mb-20 bg-card/90 backdrop-blur-sm border-primary/20 shadow-lg overflow-hidden">
            <div className="relative h-48 md:h-64 w-full">
              <Image
                src="/header.png"
                alt="Winnie the Pooh themed landscape"
                data-ai-hint="winnie pooh landscape"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
            </div>
            <CardContent className="grid md:grid-cols-3 gap-8 text-center p-8 md:p-12 -mt-16 relative z-10">
              <DetailItem icon={Calendar} title="Fecha">
                Domingo 7 de Septiembre
              </DetailItem>
              <DetailItem icon={Clock} title="Hora">
                1:40 PM
              </DetailItem>
              <DetailItem icon={MapPin} title="Ubicación">
                Jardín Los Tulipanes <br />
                <Button asChild size="lg" className="shadow-lg mt-2">
                  <a
                    href="https://maps.app.goo.gl/VHctJ9H4TUXQa2Bq8"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Como llegar
                  </a>
                </Button>
              </DetailItem>
            </CardContent>
          </Card>
        </div>

        {/* Personalized Message & RSVP */}
        <div className="grid md:grid-cols-5 gap-12 mb-12 md:mb-20 items-center px-4 py-8 md:py-16">
          <Card className="md:col-span-3 bg-card/90 backdrop-blur-sm p-8 border-primary/20">
            <h3 className="text-2xl font-headline font-bold mb-4 text-primary-foreground/90">
              Una nota de los futuros papás
            </h3>
            <p className="text-muted-foreground leading-loose">
              Nuestros corazones están llenos de emoción! Estamos muy
              agradecidos de tenerlos en nuestras vidas mientras comenzamos esta
              nueva aventura. Su amor y apoyo significan el mundo para nosotros.
              No podemos esperar para compartir este momento especial con todas
              nuestras personas favoritas.
              <br />
              <br />
              Con cariño,
              <br />
              Ricky & Mary
            </p>
          </Card>
          <Card className="md:col-span-2 bg-secondary/70 p-8 text-center flex flex-col items-center justify-center border-primary/20 h-full">
            <Send className="h-10 w-10 text-primary mb-4" />
            <p className="text-muted-foreground mb-6">
              Haznos saber si puedes asistir!
            </p>
            <Button asChild size="lg" className="shadow-lg">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Confirmar asistencia
              </a>
            </Button>
          </Card>
        </div>

        {/* Gift Registry */}
        <section className="text-center mb-12 md:mb-20 px-4 py-8 md:py-16">
          <Card className="inline-block p-8 bg-card/90 backdrop-blur-sm border-primary/20">
            <div className="flex flex-col items-center gap-4">
              <Gift className="h-10 w-10 text-primary" />
              <h3 className="text-2xl font-headline font-bold">Regalos</h3>
              <p className="text-muted-foreground max-w-md">
                Tu presencia es el único regalo que necesitamos! Sin embargo, si
                deseas consentir a nuestra dulce bebe, te agradeceríamos mucho
                pañales <span className="font-bold">Dodot sensitive</span>,{" "}
                <span className="font-bold">Bbtips sensitive</span>,{" "}
                <span className="font-bold">Huggies ultraconfort</span> y{" "}
                <span className="font-bold">kirkland</span> en etapas 1 a 3 💕
              </p>
            </div>
          </Card>
          <Image
            src="/2.png"
            alt="Winnie the Pooh themed landscape"
            className="mx-auto mt-10 "
            width={400}
            height={300}
          />
        </section>

        <footer className="text-center mt-16 text-muted-foreground text-sm px-4 py-8 md:py-16">
          <p>Baby Shower Greeicy Mariel &copy; 2025</p>
        </footer>
      </main>
    </div>
  );
}
