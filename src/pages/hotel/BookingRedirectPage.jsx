
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, ExternalLink } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const BookingRedirectPage = () => {
  const { toast } = useToast();
  const bookingPlatformUrl = 'https://www.booking.com'; // Replace with actual hotel booking link

  useEffect(() => {
    toast({
      title: "Redirection en cours...",
      description: `Vous allez être redirigé vers ${bookingPlatformUrl} pour finaliser votre réservation.`,
      duration: 5000, 
    });

    const timer = setTimeout(() => {
      window.location.href = bookingPlatformUrl;
    }, 3000); // Redirect after 3 seconds

    return () => clearTimeout(timer);
  }, [toast, bookingPlatformUrl]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center moroccan-pattern-light p-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 120 }}
        className="bg-white p-8 sm:p-12 rounded-2xl shadow-2xl max-w-md w-full"
      >
        <CalendarCheck className="w-20 h-20 text-blue-600 mx-auto mb-6 shimmer-blue-effect rounded-full p-2" />
        <h1 className="text-3xl sm:text-4xl font-playfair font-bold text-blue-800 mb-4">
          Finalisation de Votre Réservation
        </h1>
        <p className="text-gray-700 mb-6 text-lg">
          Nous vous redirigeons vers notre partenaire de réservation sécurisé.
        </p>
        <div className="animate-pulse flex items-center justify-center space-x-2 text-blue-600 mb-8">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animation-delay-200"></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animation-delay-400"></div>
          <p className="font-medium">Redirection en cours...</p>
        </div>
        <p className="text-sm text-gray-500">
          Si la redirection ne fonctionne pas automatiquement, veuillez cliquer sur le lien ci-dessous :
        </p>
        <a
          href={bookingPlatformUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center text-blue-600 hover:text-blue-800 hover:underline font-semibold group"
        >
          Aller à la page de réservation <ExternalLink className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </motion.div>
      <style jsx>{`
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
      `}</style>
    </div>
  );
};

export default BookingRedirectPage;
