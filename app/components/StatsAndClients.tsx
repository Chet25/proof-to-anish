import React from 'react';
import Image from 'next/image';

const stats = [
   { id: 1, icon: "chat", value: "456+", label: "Products" },
   { id: 2, icon: "arrow", value: "15K", label: "clientele" },
   { id: 3, icon: "anchor", value: "20", label: "Awards Winner" },
   { id: 4, icon: "search", value: "100%", label: "Work Satisfaction" },
];

const clients = [
   { name: "Sify", src: "/images/sify.jpg" },
   { name: "Tata", src: "/images/tata.jpg" },
   { name: "Delta", src: "/images/aelta.jpg" },
   { name: "Nextra", src: "/images/nextra.jpg" },
];

export default function StatsAndClients() {
   return (
      <section className="bg-[#0f0f0f] text-white py-24 relative overflow-hidden">
         {/* Background wavy line shape if available */}
         <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 opacity-30">
            <Image src="/images/counter_shape.png" alt="" fill className="object-cover object-top-left" />
         </div>

         <div className="container mx-auto px-4 relative z-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
               {stats.map((stat) => (
                  <div key={stat.id} className="relative border border-white/10 pt-12 pb-10 px-6 text-center group hover:border-yellow-500 transition-all duration-500 bg-black/20 backdrop-blur-sm hover:bg-black/40 hover:shadow-[0_0_30px_rgba(234,179,8,0.15)] hover:-translate-y-2 rounded-lg">
                     {/* Hover Effect Overlay */}
                     <div className="absolute inset-0 bg-linear-to-b from-yellow-500/0 to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-sm"></div>

                     {/* Shine Effect - Contained within a wrapper to avoid clipping the icon which sits outside */}
                     <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-sm">
                        <div className="absolute top-0 left-0 h-full w-1/2 bg-linear-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg] animate-shine z-0" />
                     </div>

                     {/* Icon Box - Centered on top border */}
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-[#bf0000] group-hover:bg-yellow-500 flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 ease-out z-20">
                        <StatIcon name={stat.icon} />
                     </div>

                     <div className="relative z-10">
                        <h3 className="text-5xl font-bold mb-3 mt-2 group-hover:text-yellow-500 transition-colors duration-300">{stat.value}</h3>
                        <p className="text-gray-400 uppercase text-sm tracking-widest font-light group-hover:text-white transition-colors duration-300">{stat.label}</p>
                     </div>
                  </div>
               ))}
            </div>

            {/* Clients Section */}
            <div className="text-center">
               <h2 className="text-4xl font-bold mb-12 text-white">Our Clients</h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
                  {clients.map((client, i) => (
                     <div key={i} className="w-full max-w-[220px] h-28 bg-white p-4 flex items-center justify-center rounded shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300">
                        <div className="relative w-full h-full">
                           <Image
                              src={client.src}
                              alt={client.name}
                              fill
                              className="object-contain"
                           />
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>
   );
}

function StatIcon({ name }: { name: string }) {
   if (name === 'chat') return <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M0 262q0 43 24.5 81T90 405q-2 7-4.5 18t-7 34.5t-3.5 39T85 512q30 0 60.5-16t48.5-32t19-16q55 0 107-21q-6-2-22.5-12T277 405h-64q-18 0-38 20q-28 25-53 36l6-77l-17-15q-68-44-68-107q0-16 6-36q-4-6-5.5-18.5T42 185v-23l1-13Q0 195 0 262zM299 0q-89 0-151.5 52T85 177q0 72 62 118t152 46q1 0 20.5 21.5t51.5 43t62 21.5q7 0 8.5-11t-1.5-26.5t-7-31.5t-7-27l-4-11q41-25 65.5-62.5T512 177q0-73-62.5-125T299 0zm102 284l-28 17l11 32q2 5 5 17t6 19q-22-15-52-45q-23-25-42-25q-70 0-120.5-32.5T130 177q-1-56 48.5-95T299 43t120.5 39t49.5 95q0 63-68 107z" /></svg>;
   if (name === 'arrow') return <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g fill="none"><path fill="#e3e3e3" d="M1.957 4.133v7.305a11.775 11.775 0 0 0 7.861 10.969l1.072.396a3.22 3.22 0 0 0 2.22 0l1.072-.396a11.78 11.78 0 0 0 7.86-10.969V4.133a1.47 1.47 0 0 0-.893-1.344A23.2 23.2 0 0 0 12 1a23.2 23.2 0 0 0-9.15 1.789a1.47 1.47 0 0 0-.893 1.344" /><path fill="#fff" d="M12 1.001a23.2 23.2 0 0 0-9.15 1.788a1.47 1.47 0 0 0-.893 1.344v7.305a11.775 11.775 0 0 0 7.861 10.969l1.072.396c.356.13.731.197 1.11.197z" /><path stroke="#191919" strokeLinecap="round" strokeLinejoin="round" d="M1.957 4.133v7.305a11.775 11.775 0 0 0 7.861 10.969l1.072.396a3.22 3.22 0 0 0 2.22 0l1.072-.396a11.78 11.78 0 0 0 7.86-10.969V4.133a1.47 1.47 0 0 0-.893-1.344A23.2 23.2 0 0 0 12 1a23.2 23.2 0 0 0-9.15 1.789a1.47 1.47 0 0 0-.893 1.344" /><path fill="#78eb7b" d="M12 15.348a4.782 4.782 0 1 0 0-9.565a4.782 4.782 0 0 0 0 9.565" /><path fill="#c9f7ca" d="M12 15.348a4.782 4.782 0 1 1 0-9.565z" /><path stroke="#191919" strokeLinecap="round" strokeLinejoin="round" d="M16.782 10.566A4.782 4.782 0 1 1 12 5.783" /><path stroke="#191919" strokeLinecap="round" strokeLinejoin="round" d="m10.087 10.088l1.55 1.162a.48.48 0 0 0 .654-.077l4.491-5.39" /></g></svg>;
   if (name === 'anchor') return <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" viewBox="0 0 128 128"><g fill="#2f2f2f"><path d="M95.48 112.66H32.46l6.11-22.84h50.8z" /><path d="M95.52 115.68H32.46c-.94 0-1.83-.44-2.39-1.18c-.57-.74-.76-1.71-.52-2.62l6.11-22.84a3.02 3.02 0 0 1 2.92-2.24h50.8c1.37 0 2.57.92 2.92 2.24l5.98 22.36c.17.38.27.81.27 1.25c-.01 1.67-1.36 3.03-3.03 3.03zm-59.13-6.05h55.15l-4.49-16.8H40.89l-4.5 16.8z" /><path d="M24.42 112.66h79.09v8.35H24.42z" /><path d="M103.51 124.03H24.42c-1.67 0-3.02-1.35-3.02-3.02v-8.35c0-1.67 1.35-3.02 3.02-3.02h79.09c1.67 0 3.02 1.35 3.02 3.02v8.35c0 1.67-1.35 3.02-3.02 3.02zm-76.07-6.04h73.05v-2.31H27.44v2.31z" /></g><defs><path id="notoV1Trophy0" d="M78.75 98.51H49.2c-1.02 0-1.85.83-1.85 1.85v8.35c0 1.02.83 1.85 1.85 1.85h29.55c1.02 0 1.85-.83 1.85-1.85v-8.35a1.852 1.852 0 0 0-1.85-1.85z" /></defs><use fill="#fcc21b" href="#notoV1Trophy0" /><g fill="#fcc21b"><path d="M20.18 18.49c-1.88 0-3.67.33-5.32.98C7.9 22.24 5.9 30.13 7.53 36.49c1.36 5.32 6.12 9.43 10.23 11.15c.94.39 1.9.69 2.83.98c.92.28 1.78.55 2.62.9c1.25.52 2.42 1.53 3.04 2.64c.62 1.12.46 1.74.12 2.98c-.09.33-.18.69-.27 1.07c-.19.88-.33 1.92-.01 2.95c.51 1.68 1.8 2.72 3.35 2.72c2.85-.08 5.01-2.4 6.03-6.39l.01-.03l.04-.17c.41-1.63.51-3.1.27-4.41c-.21-1.22-.63-2.31-1.23-3.25c-2.05-3.2-5.32-5.05-8.5-6.67c-.56-.29-1.13-.56-1.7-.83c-2.03-.97-4.14-1.98-5.63-3.56c-1.25-1.33-1.63-3.17-1.01-4.81c.58-1.54 1.89-2.51 3.58-2.66c.19-.02.38-.03.56-.03c4.35 0 7.1 4.61 9.3 8.31l.2.33l1.53 2.56l.44-2.95c.14-.91.26-1.88.26-2.82c-.01-.65.01-1.32.02-1.98c.09-4.13.19-8.8-4.34-11.47c-2.79-1.65-6.02-2.56-9.09-2.56zm73.08 32.57c.18-1.03.53-2.01 1.08-2.86c1.92-2.99 5.01-4.73 8.09-6.3c2.62-1.34 5.56-2.43 7.62-4.61c3.15-3.34 1.4-8.86-3.25-9.27c-5.5-.48-8.68 5.12-11.07 9.13c-.13-.86-.25-1.78-.25-2.65c.04-4.65-.86-9.79 3.79-12.54c3.95-2.34 9.08-3.23 13.46-1.5c6.25 2.48 8.25 9.67 6.7 15.76c-1.18 4.61-5.35 8.65-9.61 10.43c-1.78.74-3.67 1.14-5.45 1.88c-1.43.59-2.8 1.74-3.56 3.1c-1.05 1.87-.37 2.95.04 4.81c.17.79.28 1.62.04 2.4c-.34 1.11-1.18 2-2.4 1.97c-2.9-.08-4.34-3.25-4.95-5.64a.185.185 0 0 1-.02-.07c-.31-1.3-.5-2.71-.26-4.04z" /><path d="M107.82 18.49c-3.07 0-6.29.9-9.08 2.55c-4.52 2.67-4.42 7.34-4.34 11.47c.01.66.03 1.33.02 1.98c0 .94.12 1.91.26 2.82l.44 2.95l1.53-2.56l.2-.33c2.2-3.7 4.95-8.31 9.3-8.31c.18 0 .37.01.56.03c1.69.15 3 1.11 3.58 2.66c.63 1.65.24 3.49-1.01 4.81c-1.5 1.58-3.6 2.59-5.63 3.56c-.58.28-1.15.55-1.71.83c-3.18 1.62-6.45 3.47-8.5 6.68c-.6.93-1.02 2.03-1.23 3.25c-.24 1.31-.14 2.77.29 4.48l.02.06l.01.04c1.02 4 3.18 6.34 5.94 6.42c1.65 0 2.93-1.04 3.45-2.72c.32-1.03.17-2.06-.01-2.94c-.09-.39-.18-.75-.28-1.08c-.34-1.24-.51-1.87.12-2.99c.62-1.11 1.79-2.12 3.04-2.64c.84-.35 1.7-.61 2.62-.9c.93-.29 1.9-.59 2.83-.98c4.12-1.71 8.87-5.83 10.23-11.15c1.63-6.36-.38-14.25-7.34-17.01c-1.64-.65-3.43-.98-5.31-.98z" /><path d="M94.83 17.61c-5.71-5.28-14.6-7.84-22.16-8.43c-2.89-.23-5.8-.31-8.7-.32c-2.9.02-5.81.1-8.7.32c-7.55.59-16.45 3.15-22.16 8.43c-3.38 3.12-2.43 8.55-2.01 12.65c.77 7.5 2.23 17.47 7.28 23.44c1.46 1.73 2.96 3.35 4.6 4.79c1.85 1.61 3.52 3.47 5.4 5.08c2.31 1.98 4.93 4.2 5.4 7.37c.67 4.54-2.38 5.8-5.88 7.38c-2.46 1.11-5.16 3.73-4.15 6.69c1.08 3.16 5.67 2.5 8.27 2.67c7.52.49 15.07.18 22.6-.04c2.61-.08 9.68.25 9.68-3.79c0-1.45-.68-2.83-1.72-3.82c-.74-.7-1.61-1.28-2.54-1.7c-3.5-1.58-6.56-2.84-5.88-7.38c.48-3.17 3.09-5.39 5.4-7.37c1.88-1.61 3.55-3.46 5.4-5.08c1.64-1.44 3.14-3.06 4.61-4.79c5.04-5.97 6.5-15.94 7.28-23.44c.41-4.12 1.35-9.54-2.02-12.66zM63.97 29.38c-14.36 0-26-3.27-26-7.31c0-4.04 11.64-7.31 26-7.31s26 3.27 26 7.31c0 4.03-11.64 7.31-26 7.31z" /><path d="M63.97 7.78c-3.41.02-6.2.12-8.78.33c-9.15.72-17.68 3.98-22.8 8.72c-3.49 3.23-2.92 8.37-2.46 12.5l.11 1.05c.87 8.5 2.44 18.01 7.53 24.02c1.71 2.02 3.21 3.58 4.72 4.9c.86.75 1.71 1.59 2.53 2.39c.92.9 1.87 1.83 2.88 2.69c2.31 1.98 4.63 3.97 5.04 6.72c.52 3.47-1.37 4.5-5.02 6.14l-.25.11c-3.11 1.4-5.91 4.5-4.72 8.01c1.12 3.31 4.93 3.34 7.71 3.36c.54 0 1.05 0 1.5.03c2.72.18 5.65.27 8.93.27c3.92 0 7.89-.12 11.74-.25l2.03-.06c.24-.01.52-.01.83-.01c3.21-.04 9.88-.13 9.88-4.85c0-1.68-.75-3.35-2.05-4.59c-.81-.77-1.79-1.43-2.83-1.9l-.25-.11c-3.65-1.65-5.53-2.67-5.02-6.14c.41-2.76 2.74-4.75 4.99-6.67c1.06-.91 2.01-1.84 2.93-2.74c.82-.8 1.67-1.64 2.53-2.39c1.5-1.31 3-2.87 4.73-4.9c5.07-6 6.65-15.51 7.52-24.02l.12-1.06c.45-4.12 1.02-9.26-2.46-12.48c-5.12-4.74-13.65-8-22.8-8.72c-2.61-.22-5.4-.33-8.81-.35zm0 20.53c-15.45 0-24.93-3.64-24.93-6.24c0-2.61 9.49-6.24 24.93-6.24c15.45 0 24.93 3.64 24.93 6.24c0 2.61-9.48 6.24-24.93 6.24z" /></g><path fill="#855c52" d="M87.13 33.22c-.33 0-.67.11-.97.19c-.68.17-1.32.47-2 .67c-.6.17-1.17.38-1.76.58c-1.14.41-2.81.52-3.67 1.44c-.8.84-.87 2.46-1.03 3.53c-.24 1.62-.39 3.25-.6 4.88c-.4 3.11-1.2 6.14-2.24 9.1a52.26 52.26 0 0 1-2.05 4.96c-.67 1.41-1.41 2.81-2.25 4.14c-.36.56-1.47 1.94-.7 2.55c.45.36 1.39.31 1.87.09c5.3-2.5 8.93-7.35 11.41-12.51c.77-1.59 1.43-3.24 2.04-4.91c.76-2.08 1.38-4.2 1.98-6.33c.37-1.3.71-2.61.96-3.94c.19-1.02.87-3.92-.6-4.38a.908.908 0 0 0-.39-.06zM74.66 86.05c-1.13.1-2.49.11-3.28-.3c-.24-.13-.38-.29-.33-.57c.05-.3.19-.29.4-.44c.37-.26.82-.76 1.04-1.15c.67-1.2.08-2.54-.36-3.71c-.17-.45-.77-1.07-.15-1.43c.34-.19.87-.1 1.22-.02c.5.11 1.07.33 1.55.5c1.81.67 3.6 2.5 3.6 4.52c0 1.55-1.12 2.29-2.54 2.47c-.34.04-.73.09-1.15.13z" /></svg>;
   return <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 26"><path fill="currentColor" d="M10 .188A9.812 9.812 0 0 0 .187 10A9.812 9.812 0 0 0 10 19.813c2.29 0 4.393-.811 6.063-2.125l.875.875a1.845 1.845 0 0 0 .343 2.156l4.594 4.625c.713.714 1.88.714 2.594 0l.875-.875a1.84 1.84 0 0 0 0-2.594l-4.625-4.594a1.824 1.824 0 0 0-2.157-.312l-.875-.875A9.812 9.812 0 0 0 10 .188zM10 2a8 8 0 1 1 0 16a8 8 0 0 1 0-16zM4.937 7.469a5.446 5.446 0 0 0-.812 2.875a5.46 5.46 0 0 0 5.469 5.469a5.516 5.516 0 0 0 3.156-1a7.166 7.166 0 0 1-.75.03a7.045 7.045 0 0 1-7.063-7.062c0-.104-.005-.208 0-.312z" /></svg>;
}
