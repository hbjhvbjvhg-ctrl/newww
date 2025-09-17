"use client";
import {
	Capibilyties,
	Clientsservices,
	Expectations,
	Process,
	Archive,
	Heroservices,
	TelecomLayout,
} from "@/container";
import { useEffect } from "react";
import { Curve, Ready } from "@/components";

export default function Services() {
	useEffect(() => {
		(async () => {
			const LocomotiveScroll = (await import("locomotive-scroll")).default;
			const locomotiveScroll = new LocomotiveScroll();
		})();
	}, []);
	return (
		<>
			{/* Secondary Navigation - positioned outside Curve to appear right after main navbar */}
			<nav className="w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-[8vh] z-40 shadow-sm">
				<div className="padding-x py-4">
					<ul className="flex gap-8 sm:gap-4 xm:gap-4 sm:flex-wrap xm:flex-wrap">
						{["Solutions Mobiles", "Communication et Collaboration", "Réseaux et sécurité"].map((item, index) => (
							<li key={index}>
								<a
									href={`#${item.toLowerCase().replace(/\s+/g, '-').replace(/é/g, 'e').replace(/è/g, 'e')}`}
									className="text-gray-700 hover:text-blue-600 font-medium font-NeueMontreal transition-colors duration-300 relative group"
								>
									{item}
									<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
								</a>
							</li>
						))}
					</ul>
				</div>
			</nav>
			<Curve backgroundColor={"#f1f1f1"}>
				<TelecomLayout />
				<Heroservices />
				<Process />
				<Capibilyties />
				<Clientsservices />
				<Archive />
				<Expectations />
				<Ready />
			</Curve>
		</>
	);
}
