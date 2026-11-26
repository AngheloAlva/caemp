import { MailIcon, PhoneIcon, MapPinIcon } from "lucide-react"
import { createFileRoute } from "@tanstack/react-router"

import { BusinessLineContact } from "@/components/shared/business-line-contact"

export const Route = createFileRoute("/otec/contacto")({
	component: RouteComponent,
})

function RouteComponent() {
	return (
		<BusinessLineContact
			title="Contacto OTEC"
			description="¿Necesitas capacitación especializada? Contáctanos para conocer nuestros cursos y certificaciones en seguridad y operaciones industriales."
			variant="default"
			contactInfo={[
				{
					icon: MailIcon,
					value: "grupo@caemp.cl",
					href: "mailto:grupo@caemp.cl",
				},
				{
					icon: PhoneIcon,
					value: "+56 9 4476 9378",
					href: "tel:+56944769378",
				},
				{
					icon: MapPinIcon,
					value: "Blas Vial 8727, La Cisterna, Santiago",
					href: "https://www.google.com/maps/search/?api=1&query=Blas+Vial+8727,+La+Cisterna,+Santiago",
				},
			]}
		/>
	)
}
