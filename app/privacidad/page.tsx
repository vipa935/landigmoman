import type { Metadata } from 'next'
import { LegalPage } from '@/components/movant/legal-page'
import { CONTACT_EMAIL, OWNER, SUPABASE_REGION } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Política de privacidad · Moman',
  description: 'Qué datos trata Moman, para qué, con quién se comparten y cómo ejercer tus derechos.',
  alternates: { canonical: '/privacidad' },
}

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        Esta política explica qué datos trata Moman (la aplicación y la web moman.es), para qué los usa, con quién los
        comparte y qué derechos tienes.
      </p>

      <h2>Responsable</h2>
      <p>
        {OWNER.name}
        {OWNER.nif ? `, con NIF ${OWNER.nif}` : ''}
        {OWNER.address ? ` y domicilio en ${OWNER.address}` : ''}. Contacto:{' '}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>Qué datos tratamos</h2>
      <ul>
        <li><strong>Cuenta:</strong> tu correo electrónico y tu contraseña (la contraseña la gestiona el servicio de autenticación y no la vemos en claro). Si eliges entrar con Google, recibimos tu correo y los datos básicos de tu cuenta de Google (nombre y foto de perfil). Usamos tu nombre solo para saludarte en la pantalla de inicio de la app; la foto y el resto de datos no los usamos para nada más; en ese caso no hay contraseña de Moman.</li>
        <li><strong>Lo que introduces en la app:</strong> tus vehículos (nombre, marca, modelo, matrícula, bastidor, kilómetros, neumáticos, seguro, los datos de compra, el orden en que los colocas, etc.), mantenimientos, repostajes, gastos, avisos y los documentos o fotos que adjuntes.</li>
        <li><strong>Neumáticos:</strong> los juegos de neumáticos que registres en cada vehículo (modelo, medida, DOT, tipo, los kilómetros que ya llevaban y tus notas, con datos distintos para los delanteros y los traseros si lo indicas), cuándo y con cuántos kilómetros del vehículo los montas y los quitas, las permutas (fecha, kilómetros y forma de hacerlas), la tracción y el uso del vehículo si los indicas, los ajustes de los avisos de neumáticos de cada vehículo (si están activados, el límite de kilómetros, a cuántos años del DOT avisarte, cada cuántos meses recordarte revisar la presión y el estado, y la fecha de tu última revisión) y el mantenimiento o la factura con la que se anotó cada cambio. Son datos de tu cuenta, como los demás, y se tratan igual.</li>
        <li><strong>Ajustes de notificaciones:</strong> la hora elegida, tu zona horaria, la suscripción de notificaciones de tu navegador o dispositivo y tus preferencias sobre qué avisos recibir (gastos de vehículos compartidos, repostajes sin kilómetros y neumáticos). Para recordarte los kilómetros de un repostaje que guardas sin ellos, apuntamos ese repostaje en una cola temporal durante unos 45 minutos y la limpiamos a la semana. Para no repetirte un aviso de neumáticos ya enviado, guardamos qué aviso se te envió y cuándo.</li>
        <li><strong>Sugerencias y comentarios:</strong> si usas el apartado de Ajustes para escribirnos, guardamos tu mensaje, el tipo que elijas (sugerencia, fallo u otro), la versión de la app y la fecha, junto con tu cuenta, para poder leerlo y mejorar la app. Solo lo ve la persona que administra Moman. Si borras tu cuenta, se borran tus mensajes.</li>
        <li><strong>Uso del escáner:</strong> un contador de lecturas por día para aplicar el límite de tu plan: 3 lecturas al mes en el plan Free y hasta 100 al mes en Premium.</li>
        <li><strong>Transferencia de vehículos (Premium):</strong> si transfieres un vehículo, guardamos el código de la transferencia, su caducidad (30 minutos), su estado y la fecha. La persona que lo acepta recibe una copia de los datos que tú elijas (ficha del vehículo, mantenimientos, repostajes, neumáticos —juegos, montajes y, si tiene Premium, permutas— y fecha de la ITV) y no recibe tu identidad, el seguro, las facturas o fotos adjuntas, tus notas ni el resto de tus avisos. Tú conservas tu copia.</li>
        <li><strong>Compartir un vehículo (Premium):</strong> si invitas a otra persona a uno de tus vehículos, guardamos la invitación (su código, el permiso que elijas —colaborador o solo lectura—, su caducidad de 7 días y si ya se ha usado) y la relación entre ese vehículo y la persona que la acepta, con su permiso y la fecha. La persona invitada ve el vehículo entero (la ficha, los datos de compra, los neumáticos, los mantenimientos, los repostajes, los avisos y los documentos adjuntos) y, si es colaboradora, también puede añadir, editar y borrar mantenimientos, repostajes, avisos, documentos y neumáticos y actualizar el kilometraje. Tú ves su nombre y ella el tuyo; si la cuenta no tiene nombre, se muestra la parte del correo anterior a la @. El correo completo no se muestra.</li>
        <li><strong>Resumen mensual por correo (opcional):</strong> si lo activas, cada mes te enviamos un correo con el gasto de tus vehículos del mes anterior (mantenimiento y combustible), la comparación con el mes anterior, los avisos que vencen pronto y, si tienes el plan Free, información sobre lo que incluye Moman Premium. Guardamos si lo has activado o no, cuándo, y un código personal para el enlace de baja. Puedes desactivarlo cuando quieras en Ajustes o con el enlace «Darme de baja» que lleva cada correo.</li>
        <li><strong>Plan y avisos de Premium y Flotas:</strong> tu plan (gratuito o de pago) y, cuando intentas añadir más vehículos de los que permite tu plan, un registro de cuántas veces has visto la pantalla «Moman Premium, muy pronto» (plan Free) o «Plan Flotas, más adelante» (plan Premium) y cuántos vehículos tienes, para medir el interés. Si además pulsas «Avísame» o «Me interesa», guardamos tu correo electrónico, con tu consentimiento, para avisarte del lanzamiento de Moman Premium o del plan Flotas (según la pantalla en la que lo pidas) y enviarte comunicaciones comerciales sobre él (novedades y ofertas), como máximo 3 al mes. Puedes cancelar cada aviso en la app, en Ajustes → Privacidad y cuenta, y tu correo se borra.</li>
        <li><strong>«Me interesa» de la web:</strong> si en moman.es pulsas «Me interesa» bajo un plan de pago, guardamos el correo electrónico que escribas y el plan que te interesa, con tu consentimiento (la casilla que marcas), para avisarte cuando ese plan esté disponible y enviarte comunicaciones comerciales sobre él (novedades y ofertas), como máximo 3 al mes. No lo usamos para nada más. Puedes darte de baja en cualquier momento con el enlace de cada correo o escribiendo a {CONTACT_EMAIL}, y borraremos tu correo.</li>
      </ul>

      <h2>Compartir un vehículo con otra persona</h2>
      <p>
        Compartir un vehículo es una decisión tuya, como propietario: tú eliges con quién y con qué permiso. Moman no
        comprueba quién es la persona invitada, así que invita solo a quien quieras que vea todo el historial de ese
        vehículo, también los datos de compra y los documentos adjuntos. El vehículo sigue siendo tuyo: la ficha, los
        datos de compra, la transferencia y el borrado son solo del propietario, y lo que anote un colaborador se guarda
        en tu cuenta y cuenta en tu espacio de almacenamiento. Puedes quitar el acceso en cualquier momento, y la persona
        invitada puede salir cuando quiera; lo que haya anotado se queda en el historial del vehículo. Cada gasto o registro guarda quién lo anotó, y las personas con acceso ven ese nombre (el de su perfil) junto al gasto y un resumen de lo gastado por cada persona. También reciben las notificaciones de los avisos de ese vehículo, si las tienen activadas. Además, reciben una notificación cuando otra persona anota un gasto en ese vehículo (con su nombre y el importe), que cada una puede desactivar en Ajustes. Si dejas de tener
        Premium, las personas invitadas dejan de ver el vehículo (no se borra nada y vuelven a verlo si lo recuperas).
        Si eliminas tu cuenta, desaparece el vehículo también para ellas. Una persona invitada solo ve ese vehículo, no
        el resto de tu cuenta, y la copia de seguridad en Excel de cada persona incluye solo sus propios vehículos.
      </p>

      <h2>Límite de almacenamiento de adjuntos</h2>
      <p>
        Cada plan incluye un espacio para los documentos que adjuntas y las fotos de tus vehículos: 25 MB en el plan Free
        y 500 MB en Premium. Para aplicar el límite, Moman calcula cuánto espacio ocupan tus archivos. Si llegas al
        límite no se borra nada: tus archivos se conservan y puedes verlos y descargarlos, pero no podrás subir
        nuevos hasta que borres adjuntos que ya no necesites (o, cuando esté disponible, pases a Premium).
      </p>

      <h2>Escáner de documentos con inteligencia artificial</h2>
      <p>
        Cuando usas el escáner, la foto o el PDF que eliges se envía a Anthropic, el proveedor de la inteligencia
        artificial, únicamente para leer su contenido y devolverte los datos. El escáner no guarda esa foto ni ese PDF en
        nuestros servidores. Si además decides adjuntarlo a un registro, se guarda como cualquier otro adjunto. Moman
        está diseñado para ignorar datos personales del titular del documento (nombre, DNI, dirección, cuentas), pero
        te recomendamos no enviar documentos que no necesites. Puedes consultar cómo trata los datos Anthropic en su
        política de privacidad. Siempre revisas los datos antes de guardarlos.
      </p>

      <h2>Imágenes orientativas</h2>
      <p>
        Para mostrar una imagen orientativa de tu vehículo, la app consulta Wikipedia y Wikimedia Commons con la marca,
        el modelo y el año (no con datos personales). Como en cualquier consulta a internet, esos servicios pueden ver la
        dirección IP de tu dispositivo.
      </p>

      <h2>Conexión con agentes de IA</h2>
      <p>
        En Ajustes → Agente de IA puedes crear una clave para conectar un agente de inteligencia artificial que elijas
        (por ejemplo Muse, de Meta) y que anote y corrija repostajes, mantenimientos y estacionamientos en tus vehículos. Con esa
        clave, el agente puede ver tus vehículos, sus últimos registros y tus categorías, anotar datos nuevos y corregir
        los que ya has guardado (no puede borrarlos). Solo
        puede acceder a tus propios vehículos. No creamos ninguna clave si tú no lo haces. Lo que le digas al agente y
        los datos que reciba de Moman pasan por el servicio de ese agente, que los trata según su propia política:
        elige uno de confianza. De cada clave guardamos solo una huella cifrada (no la clave), su nombre y la fecha de
        último uso, y un registro de las acciones del agente (qué herramienta usó y un resumen corto) que ves en
        Ajustes y se borra a los 30 días. Los registros que anota el agente quedan marcados como tales. Puedes revocar la
        clave cuando quieras y el agente deja de tener acceso al instante.
      </p>

      <h2>Enlaces de afiliado</h2>
      <p>
        En la tarjeta de Neumáticos, el botón «Ver precios» lleva a la tienda neumaticos-online.es con la medida de tus
        neumáticos. Es un enlace de afiliado de la red Awin: si compras después, Moman puede recibir una comisión, sin
        coste adicional para ti. Al tocarlo sales de la app y pasas por Awin a la tienda; ellos pueden ver la dirección
        IP de tu dispositivo y usar cookies para registrar la venta, según sus propias políticas. En el enlace solo
        incluimos la medida del neumático y una referencia interna que indica que el clic viene de Moman: no incluimos
        tu cuenta, tu correo ni los datos de tu vehículo, y no recibimos tus datos de compra.
      </p>

      <h2>Con quién compartimos los datos</h2>
      <ul>
        <li><strong>Supabase:</strong> base de datos, autenticación y almacenamiento de archivos. {SUPABASE_REGION ? ` Región del proyecto: ${SUPABASE_REGION}.` : ''}</li>
        <li><strong>Cloudflare:</strong> alojamiento de la web y de la app.</li>
        <li><strong>Resend:</strong> envío de los correos de tu cuenta y, si lo activas, del resumen mensual (el de confirmación, que incluye una breve bienvenida con lo que ofrece el plan Free y el aviso de que Premium llegará pronto; el de bienvenida, con ese mismo contenido, si entras con Google; y el de cambio de contraseña), para lo que necesita tu dirección de correo.</li>
        <li><strong>Google:</strong> inicio de sesión con tu cuenta de Google (solo si eliges esa opción).</li>
        <li><strong>Anthropic:</strong> lectura de documentos con el escáner (solo cuando lo usas).</li>
        <li><strong>Servicios de notificaciones push</strong> del navegador o del sistema (por ejemplo Google, Mozilla o Apple), solo si activas las notificaciones.</li>
        <li><strong>Wikimedia:</strong> imágenes orientativas.</li>
        <li><strong>Tu agente de IA (por ejemplo Muse):</strong> solo si tú creas una clave y se la das (ver «Conexión con agentes de IA»).</li>
        <li><strong>Awin y neumaticos-online.es:</strong> solo si pulsas el botón «Ver precios» de la tarjeta de Neumáticos (ver «Enlaces de afiliado»).</li>
      </ul>
      <p>No vendemos tus datos ni mostramos anuncios dentro de la app. El único contenido comercial es el enlace «Ver precios», que solo se abre si lo pulsas.</p>

      <h2>Para qué y con qué base</h2>
      <p>
        Tratamos tus datos para prestarte el servicio que has solicitado al crear tu cuenta: guardar tu información,
        enviarte los avisos y generar tus informes. Las notificaciones y el escáner solo funcionan si tú los activas o
        los usas. Los avisos y las comunicaciones comerciales sobre Premium y Flotas se basan en tu consentimiento, que
        puedes retirar en cualquier momento. Cuando compartes un vehículo, lo haces porque lo pides tú: tratamos esos datos para dar acceso a la persona que tú invitas. El resumen mensual por correo solo lo enviamos a quien lo activa, y esa es la base (tu consentimiento), que puedes retirar en cualquier momento.
      </p>

      <h2>Cookies y almacenamiento</h2>
      <p>
        La web no usa cookies de seguimiento ni herramientas de analítica. La app guarda en tu dispositivo la sesión y
        una copia temporal de tus datos para ir más rápido, necesarias para que funcione. También guarda, solo en tu
        dispositivo, si ya has visto la pantalla de Moman Premium y si has cerrado su tarjeta en Inicio, para no
        volver a mostrártelas a cada rato.
      </p>

      <h2>Cuánto tiempo los conservamos</h2>
      <p>Mientras mantengas tu cuenta. Si la eliminas, borramos tus datos (consulta cómo en la página «Eliminar cuenta»). Si eres la persona invitada a un vehículo y eliminas tu cuenta, se borra tu acceso, y lo que anotaste se queda en el vehículo de su propietario. Las invitaciones sin usar caducan a los 7 días.</p>

      <h2>Si Moman deja de funcionar</h2>
      <p>
        Si algún día tuviéramos que cerrar el servicio, te avisaremos con antelación (al menos 30 días) por correo y
        dentro de la app. Durante ese plazo podrás exportar tus datos a Excel y sacar tus informes en PDF. Pasado el
        plazo, borraremos los datos de las cuentas.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes acceder a tus datos, rectificarlos, pedir su supresión, oponerte a su tratamiento, limitarlo o pedir su
        portabilidad. En la app puedes exportar tus datos a Excel y sacar informes en PDF. Para ejercer cualquier
        derecho escribe a <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Si crees que no hemos atendido tu
        solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).
      </p>

      <h2>Menores</h2>
      <p>Moman no está dirigida a menores de 14 años.</p>

      <h2>Cambios</h2>
      <p>Si cambiamos esta política, actualizaremos la fecha de arriba.</p>
    </LegalPage>
  )
}
