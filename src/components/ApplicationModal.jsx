import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const WHATSAPP_NUMBER = "51969740126";

// Logo oficial de WhatsApp (SVG)
function WhatsAppIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function ApplicationModal({ league }) {
  // --- Estados de los 3 inputs ---
  const [nombreFC, setNombreFC] = useState("");
  const [uid, setUid] = useState("");
  const [grl, setGrl] = useState("");
  const [copied, setCopied] = useState(false);

  // --- Texto concatenado en tiempo real ---
  const message = useMemo(() => {
    return `Vengo de la pág web  y deseo ingresar a la liga ${league.name} y dejo mis siguientes datos: Nombre de FC: ${nombreFC}, UID: ${uid}, GRL: ${grl}.`;
  }, [league.name, nombreFC, uid, grl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback para navegadores sin permisos de portapapeles
      const el = document.createElement("textarea");
      el.value = message;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full" size="lg">
          Quiero entrar a la liga
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] w-[calc(100%-2.5rem)] max-w-md overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl leading-tight">
            Postular a{" "}
            {league.name}
          </DialogTitle>
          <DialogDescription>
            Completa tus datos del juego. El mensaje se genera automáticamente para que lo
            envíes por WhatsApp.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          {/* Input 1 */}
          <div className="grid gap-2">
            <Label htmlFor="nombreFC">Nombre de FC MOBILE</Label>
            <Input
              id="nombreFC"
              placeholder="Ej. Markilocuras"
              value={nombreFC}
              onChange={(e) => setNombreFC(e.target.value)}
            />
          </div>

          {/* Input 2 */}
          <div className="grid gap-2">
            <Label htmlFor="uid">UID del Juego</Label>
            <Input
              id="uid"
              placeholder="Ej. 375785172735602688"
              value={uid}
              onChange={(e) => setUid(e.target.value)}
            />
          </div>

          {/* Input 3 */}
          <div className="grid gap-2">
            <Label htmlFor="grl">GRL Actual </Label>
            <Input
              id="grl"
              type="number"
              placeholder={`Mínimo ${league.grl}`}
              value={grl}
              onChange={(e) => setGrl(e.target.value)}
            />
          </div>

          {/* Vista previa en tiempo real (solo lectura) */}
          <div className="grid gap-2">
            <Label htmlFor="preview">Vista previa del mensaje</Label>
            <Textarea
              id="preview"
              readOnly
              value={message}
              className="resize-none text-muted-foreground"
              rows={4}
            />
          </div>
        </div>

        {/* Acciones */}
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={handleCopy}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" /> ¡Copiado!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> Copiar Texto
              </>
            )}
          </Button>

          <Button
            type="button"
                        className="w-full"
            onClick={handleWhatsApp}
          >
            <WhatsAppIcon className="h-4 w-4" /> Abrir WhatsApp
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
