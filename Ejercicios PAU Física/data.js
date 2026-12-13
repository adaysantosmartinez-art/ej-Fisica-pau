const R=String.raw;
const CG='https://ciug.gal/PDF/',EH='https://www.ehu.eus/documents/d/unibertsitaterako-sarbidea/';
const EXAMS=[
{t:'Galicia',y:2025,c:'Ordinaria',src:[['Documento oficial (CiUG)',CG+'2025/PAU/ordinaria/criterios/23.pdf']],q:[
['P1.1','g',`El satélite SpainSat NG I (6,1 t) está en órbita geoestacionaria a 35786 km sobre la Tierra.
1) Dibuja la órbita indicando la fuerza gravitatoria. 2) Calcula la aceleración gravitatoria que experimenta. 3) Calcula su velocidad orbital.
Datos: G = 6,67×10⁻¹¹ N·m²·kg⁻²; R_T = 6,37×10⁶ m; M_T = 5,98×10²⁴ kg.`,`2) g = G·M_T/(R_T+h)² = 0,224 m/s²
3) v = 3072,94 m/s`],
['P1.2','g',`Si un satélite en órbita alrededor de la Tierra pierde masa en su recorrido, su período: 1) se reduce en la misma proporción; 2) aumenta en esa proporción; 3) no varía. Justifica.`,`Respuesta 3: no varía. El período no depende de la masa del satélite: T = 2π(R_T+h)/v, con v = √(G·M_T/(R_T+h)).`],
['P1.3','g',`SpainSat NG I (6,1 t), órbita geoestacionaria a 35786 km de altura.
1) Calcula el trabajo mínimo para situarlo en esa órbita desde la superficie. 2) Calcula la velocidad mínima para abandonar la órbita y alejarse definitivamente.
Datos: G = 6,67×10⁻¹¹ N·m²·kg⁻²; R_T = 6,37×10⁶ m; M_T = 5,98×10²⁴ kg.`,`1) W = 3,53×10¹¹ J
2) Velocidad de escape desde la órbita: 4350,2 m/s (incremento sobre la velocidad orbital: 1277,6 m/s)`],
['P2.1','e',`Se abandona en reposo un electrón en una región con campos magnético y eléctrico uniformes, estacionarios y paralelos entre sí. Adquirirá un movimiento: a) circular uniforme; b) rectilíneo uniforme; c) rectilíneo uniformemente acelerado. Justifica.`,`c). Con v₀ = 0 solo actúa la fuerza eléctrica, constante; la velocidad queda paralela a B, así que no aparece fuerza magnética.`],
['P2.2.1','e',`En los vértices de un triángulo equilátero de 70 cm de lado hay cargas de +1 μC, −1 μC y −2 μC.
a) Calcula el campo eléctrico en el vértice de la carga de −2 μC. b) Calcula el trabajo del campo cuando esa carga se desplaza hasta el infinito.
Dato: K = 9×10⁹ N·m²·C⁻².`,`a) E = 1,84×10⁴ i N/C
b) W = 0 J (el potencial en ese vértice es nulo)`],
['P2.2.2','e',`Por un conductor vertical circula una corriente de 2 A hacia arriba.
a) ¿Qué campo magnético crea a 10 cm? Explica dirección y sentido. b) A esa distancia se sitúa un segundo conductor paralelo con 1 A en el mismo sentido. ¿Qué fuerza por unidad de longitud actúa sobre cada uno? ¿Atractiva o repulsiva?
Dato: μ₀ = 4π×10⁻⁷ T·m·A⁻¹.`,`a) B = 4×10⁻⁶ T, tangente a circunferencias centradas en el hilo; antihorario visto desde arriba.
b) F/l = 4×10⁻⁶ N/m, atractiva`],
['P3.1','p',`Se coloca un objeto a 15 cm de una lente convergente de 30 cm de distancia focal. La imagen es: a) real, invertida y aumentada; b) virtual, derecha y aumentada; c) real, derecha y reducida. Justifica.`,`b). Con el objeto entre el foco y la lente, la imagen es virtual, derecha y mayor.`],
['P3.2.1','o',`Una onda en una cuerda es y(t,x) = 4·sen[2π(50t − 0,20x)] (SI). Determina: a) la longitud de onda y el período; b) la velocidad de propagación y la velocidad máxima de un punto de la cuerda.`,`a) λ = 5 m; T = 0,02 s
b) v = 250 m/s; v_máx = 400π m/s`],
['P3.2.2','o',`Péndulo simple. Longitudes (m): 0,60; 0,82; 0,90; 1,05. Tiempo de 10 oscilaciones (s): 15,6; 18,2; 19,1; 20,5.
a) Representa T² frente a la longitud. b) Determina g a partir de la gráfica.`,`Pendiente = 4π²/g ≈ 4 s²/m, de donde g ≈ 9,8 m/s²`],
['P4.1','m',`Un astronauta que viaja a 0,9c mide la velocidad de un rayo de luz emitido desde su nave. Obtiene: a) 0,1c; b) c; c) 1,9c. Justifica.`,`b). Postulado de la relatividad especial: la velocidad de la luz es la misma en todos los sistemas inerciales.`],
['P4.2.1','m',`El ¹⁴C tiene un período de semidesintegración de 5570 años.
a) Calcula la constante de desintegración y la vida media. b) Un fragmento de madera contiene el 62 % del ¹⁴C de las maderas actuales. Determina su antigüedad.`,`a) λ = 1,244×10⁻⁴ años⁻¹; τ = 8035,8 años
b) t = 3842,7 años`],
['P4.2.2','m',`Sobre un cátodo de volframio incide radiación de 0,20 μm. Calcula: a) la velocidad máxima de los electrones; b) su longitud de onda de De Broglie.
Datos: f₀ = 1,30×10¹⁵ Hz; h = 6,63×10⁻³⁴ J·s; c = 3×10⁸ m/s; mₑ = 9,1×10⁻³¹ kg.`,`a) v = 5,4×10⁵ m/s
b) λ = 1,35×10⁻⁹ m`]]},
{t:'Galicia',y:2025,c:'Extraordinaria',src:[['Documento oficial (CiUG)',CG+'2025/PAU/extraordinaria/criterios/23.pdf']],q:[
['P1.1','g',`La Estación Espacial Internacional completa unas 16 vueltas en 24 h con una celeridad de 28000 km/h.
1) ¿Cada cuántas horas se ve un amanecer desde ella? 2) ¿A qué altura sobre Galicia está al pasar por su vertical?
Dato: R_T = 6,37×10⁶ m.`,`1) Cada 1,5 h
2) h = 6684,5 − 6370 = 314,5 km`],
['P1.2','g',`Con la celeridad y el número de vueltas diarias de la EEI, ¿podrías calcular la masa de la Tierra? 1) No; 2) Sí, sin más datos; 3) Sí, con la masa de la EEI; 4) Sí, con G. Justifica.`,`Respuesta 4. M_T = v²·r/G: solo falta la constante G.`],
['P1.3','g',`EEI: 4,2×10⁵ kg, órbita de radio 6684,5 km.
1) Calcula su energía mecánica en órbita. 2) Explica y calcula la energía cinética mínima que habría que comunicarle en la superficie para ponerla en órbita.
Datos: G = 6,67×10⁻¹¹ N·m²·kg⁻²; R_T = 6,37×10⁶ m; M_T = 5,98×10²⁴ kg.`,`1) E_m = −1,25×10¹³ J
2) E_c mín = 1,38×10¹³ J`],
['P2.1','e',`El flujo magnético a través de una espira plana en un campo uniforme es máximo si: a) disminuye la superficie; b) la espira está paralela al campo; c) está perpendicular al campo. Justifica.`,`c). Φ = B·S·cos α es máximo cuando cos α = 1.`],
['P2.2.1','e',`En (0,15) hay una carga de −6,0×10⁻⁵ C y en el origen una de 1,5×10⁻⁴ C (coordenadas en m). Calcula en P(36,0): a) el campo eléctrico; b) el potencial.
Dato: K = 9×10⁹ N·m²·C⁻².`,`a) E = (714,0 i + 136,5 j) N/C
b) V = 2,365×10⁴ V`],
['P2.2.2','e',`Un electrón se acelera desde el reposo con 1000 V y entra con velocidad v j en un campo B = −0,24 k T.
a) Calcula v y el radio de la trayectoria. b) Calcula el campo eléctrico necesario para que no se desvíe.
Datos: |qₑ| = 1,6×10⁻¹⁹ C; mₑ = 9,1×10⁻³¹ kg.`,`a) v = 1,88×10⁷ m/s; r = 4,46×10⁻⁴ m
b) E = 4,5×10⁶ i N/C`],
['P3.1','p',`Cuando la luz pasa a un medio de menor índice de refracción, el ángulo de refracción es: a) igual al de incidencia; b) menor; c) mayor. Justifica.`,`c). Ley de Snell: n₁ sen i = n₂ sen r, con n₂ < n₁.`],
['P3.2.1','o',`Onda en una cuerda: y(x,t) = 0,03·sen(2,2x − 3,5t) (SI). Determina: a) longitud de onda y período; b) velocidad de propagación y velocidad máxima de un punto.`,`a) λ = 2,9 m; T = 1,8 s
b) v = 1,6 m/s; v_máx = 0,11 m/s`],
['P3.2.2','p',`Lente convergente. s (m): 0,50; 0,65; 0,80; 0,95. s′ (m): 0,49; 0,41; 0,36; 0,34.
a) Determina la potencia. b) Calcula la focal y dibuja el diagrama de rayos con la experiencia 1.`,`a) P = 4,01 dioptrías
b) f = 0,25 m. Para s ≈ 2f la imagen es real, invertida y de igual tamaño.`],
['P4.1','m',`Se iluminan con luz de 0,55 μm una superficie de sodio (f₀ = 5,60×10¹⁴ Hz) y otra de potasio (f₀ = 5,32×10¹⁴ Hz). Experimentan efecto fotoeléctrico: a) ambas; b) solo el sodio; c) solo el potasio.`,`c). f = 5,45×10¹⁴ Hz, mayor que el umbral del potasio y menor que el del sodio.`],
['P4.2.1','m',`El ¹⁴₆C es un emisor β⁻; su masa atómica es 14,0032 u.
a) Determina Z y A del átomo resultante. b) Calcula la energía de enlace del ¹⁴C.
Datos: m_p = 1,0073 u; m_n = 1,0087 u; mₑ = 5,5×10⁻⁴ u; 1 u = 931,5 MeV/c².`,`a) Z = 7, A = 14
b) E = 105,73 MeV`],
['P4.2.2','m',`Se reciben 100 g de un isótopo; en 2 h se desintegra el 20 %. Determina: a) la constante radiactiva y el período de semidesintegración; b) la masa que queda a las 20 h.`,`a) λ = 0,11 h⁻¹; T½ = 6,30 h
b) m = 11 g`]]},
{t:'Galicia',y:2024,c:'Ordinaria',src:[['Documento oficial (CiUG)',CG+'examesabauanosanteriores/probas/2024/23_fisica.pdf']],q:[
['P1','e',`Elige y justifica.
1.1. Una partícula de 5 nC entra en un campo B = 0,6 i T con v = 8×10⁶ j m/s y describe una circunferencia de 2 μm de radio. Su masa es: a) 7,5×10⁻²²; b) 4,5×10⁻²²; c) 2,5×10⁻²² kg.
1.2. Donde el potencial eléctrico es constante, el campo es: a) constante; b) nulo; c) depende del punto.`,`1.1: a) m = qBr/v = 7,5×10⁻²² kg
1.2: b) E = 0`],
['P2','o',`Elige y justifica.
2.1. La velocidad de una onda en un punto: a) varía con la fase; b) varía con la distancia al origen; c) varía al cambiar el medio.
2.2. Un péndulo tiene período 1 s. Al duplicar su longitud, el período es: a) 1/2 s; b) √2 s; c) 2 s.`,`2.1: c)
2.2: b) T ∝ √l`],
['P3','m',`Elige y justifica.
3.1. En una célula fotoeléctrica iluminada con 1,6×10¹⁵ Hz el potencial de frenado es 2 V. Con luz de 187,5 nm será: a) menor; b) mayor; c) igual. (c = 3×10⁸ m/s)
3.2. Una nave viaja a 0,866c. Un observador terrestre mide 100 m; su piloto medirá: a) 50; b) 100; c) 200 m.`,`3.1: c) 187,5 nm corresponde a 1,6×10¹⁵ Hz
3.2: c) 200 m`],
['P4 (práctica)','g',`Satélites alrededor de la Tierra (distancia media al centro en km; período en min): DELTA 1-R/B 7595, 158; O3B PFM 14429, 288; GOES 2 36005, 1449; NOAA 7258, 102.
a) Determina la masa de la Tierra. b) Calcula el error relativo frente a 5,98×10²⁴ kg.
Dato: G = 6,67×10⁻¹¹ N·m²·kg⁻².`,`a) M = 4π²r³/(G·T²). Valores: 2,88; 5,98; 3,66; 6,04 (×10²⁴ kg). Media: 4,64×10²⁴ kg
b) 22,4 %`,`los datos de la tabla no son coherentes entre sí (36005 km es aproximadamente la altura de un satélite geoestacionario, no su distancia al centro). Por eso el error oficial es tan grande.`],
['P5','g',`Un objeto de 20 kg está entre la Tierra y el Sol donde la fuerza gravitatoria neta es nula. Calcula: a) su distancia al centro de la Tierra; b) la aceleración que provoca sobre la Tierra.
Datos: M_T = 5,98×10²⁴ kg; M_S = 2,00×10³⁰ kg; d = 1,50×10¹¹ m; G = 6,67×10⁻¹¹.`,`a) r = 2,59×10⁸ m
b) a = 1,99×10⁻²⁶ m/s²`],
['P6','e',`Una carga Q está en el origen. En un punto A del eje X, V = −120 V y E = −80 i N/C. Calcula: a) la posición de A y el valor de Q; b) el trabajo de la fuerza eléctrica para llevar un electrón de B(2,2) a A.
Datos: K = 9×10⁹; |qₑ| = 1,6×10⁻¹⁹ C.`,`a) A(1,5; 0) m; Q = −2×10⁻⁸ C
b) W = −9,02×10⁻¹⁸ J`],
['P7','p',`Con una lupa de 5 cm de focal se quiere ver una moneda 10 veces mayor. a) ¿A qué distancia hay que ponerla? b) Dibuja el diagrama de rayos e indica las características de la imagen.`,`a) A 4,5 cm de la lente (s′ = −45 cm)
b) Imagen virtual, derecha y mayor`],
['P8','m',`En 1911 se guardan 2,00 g de radio-226 (T½ = 1,59×10³ años). Calcula: a) la cantidad que queda y su actividad en la actualidad (2024); b) los años hasta reducirse al 1 %.
Dato: N_A = 6,02×10²³.`,`a) 1,90 g; A ≈ 6,9×10¹⁰ Bq
b) ≈ 1,06×10⁴ años`]]},
{t:'Galicia',y:2024,c:'Extraordinaria',src:[['Documento oficial (CiUG)',CG+'examesabauanosanteriores/probas/2024/23_fisica.pdf']],q:[
['P1','g',`Elige y justifica.
1.1. El momento angular de un satélite en órbita estable respecto al centro del planeta: a) aumenta; b) es cero; c) es constante.
1.2. Si vₑ es la velocidad de escape desde la superficie terrestre, desde una altura de dos radios es: a) vₑ/3; b) vₑ/2; c) vₑ/√3.`,`1.1: c)
1.2: c) vₑ/√3`],
['P2','e',`Elige y justifica.
2.1. Q₁ (−8 C) ejerce sobre Q₂ (−5 C) una fuerza de 100 i N. El campo de Q₁ en la posición de Q₂ es: a) 20 i; b) −12,5 i; c) −20 i N/C.
2.2. La f.e.m. inducida en una espira perpendicular a B es mayor si B: a) baja de 300 mT a 0 en 1 ms; b) sube de 1 T a 1,2 T en 1 ms; c) es constante de 1,5 T.`,`2.1: c) E = F/Q₂ = −20 i N/C
2.2: a) 300·S V, frente a 200·S V y 0`],
['P3','o',`Elige y justifica.
3.1. La energía mecánica de un oscilador armónico: a) se duplica al duplicar la amplitud; b) se duplica al duplicar la frecuencia; c) se cuadruplica al duplicar la amplitud.
3.2. Para que una lente convergente de focal 10 cm forme una imagen real a la misma distancia que el objeto, este debe estar a: a) 5; b) 20; c) 10 cm.`,`3.1: c) E ∝ A²
3.2: b) 20 cm (s = 2f)`],
['P4 (práctica)','m',`Efecto fotoeléctrico. V de frenado (V): 0,154; 0,568; 0,982; 1,395; 1,809. Frecuencia (10¹⁴ Hz): 4; 5; 6; 7; 8.
a) Representa ν frente a V y razona el signo de la ordenada en el origen. b) Deduce h.
Dato: |qₑ| = 1,6×10⁻¹⁹ C.`,`a) Positiva: es la frecuencia umbral
b) h = 6,6×10⁻³⁴ J·s`],
['P5','g',`El telescopio Hubble orbita a 520 km de altura. Calcula: a) su período; b) el potencial gravitatorio terrestre en su órbita.
Datos: R_T = 6370 km; M_T = 5,98×10²⁴ kg; G = 6,67×10⁻¹¹.`,`a) T = 5690 s
b) V = −5,79×10⁷ J/kg`],
['P6','e',`Un ion K⁺ entra con v = 8×10⁴ i m/s en B = 0,1 k T y describe una trayectoria circular de 65 cm de diámetro. a) Calcula su masa. b) Determina el campo eléctrico para que no se desvíe.
Dato: |qₑ| = 1,6×10⁻¹⁹ C.`,`a) m = 6,5×10⁻²⁶ kg
b) E = 8×10³ j N/C`],
['P7','p',`Un rayo de luz roja pasa de vidrio (n = 1,60) a aire con un ángulo de incidencia de 30°. Determina: a) el ángulo de refracción; b) el ángulo de incidencia máximo para que pase al aire.`,`a) 53,13°
b) 38,68°`],
['P8','m',`Una pieza tiene 10²⁰ núcleos radiactivos con T½ = 29 años. a) ¿Cuántos se desintegran el primer año? b) Es segura con actividad menor de 600 Bq: ¿cuántos años deben pasar?`,`a) 2,4×10¹⁸ núcleos
b) ≈ 780 años`]]},
{t:'Galicia',y:2021,c:'Ordinaria',src:[['Documento oficial (CiUG)','https://www.ciug.gal/PDF/ABAU2021/exames_ordinaria/criterios/23_fisica_criterios_ord.pdf']],q:[
['P1.1','e',`La energía potencial de una carga positiva en un campo eléctrico uniforme aumenta si se desplaza: a) en el sentido del campo; b) en sentido opuesto; c) perpendicularmente. Justifica.`,`b)`],
['P1.2','g',`Dos satélites describen órbitas circulares de radios 1,050R y 1,512R alrededor de un planeta. La relación entre sus velocidades es: a) 1,2; b) 2,07; c) 4,4.`,`a) v_A/v_B = √(1,512/1,050) = 1,2`],
['P2.1','e',`El radio de la órbita de una carga en un campo magnético perpendicular a su velocidad: a) aumenta al aumentar B; b) aumenta al aumentar la energía cinética; c) no depende de la energía cinética.`,`b) r ∝ √E_c`],
['P2.2','o',`Una onda se propaga a 300 m/s con período 2×10⁻² s. Dos puntos a 20 m y 38 m del foco están: a) en fase; b) en oposición; c) en otra situación.`,`a) λ = 6 m y Δx = 18 m = 3λ`],
['P3.1','o',`Un ciclista circula entre dos coches parados con bocinas idénticas: C1 delante y C2 detrás. Percibe mayor frecuencia en: a) C1; b) ambas igual; c) C2.`,`a) Efecto Doppler: se acerca a C1 y se aleja de C2.`],
['P3.2','m',`Un fotón de 500 nm tiene un momento lineal de: a) cero; b) 3,31×10⁻²⁵; c) 1,33×10⁻²⁷ kg·m/s. (h = 6,63×10⁻³⁴ J·s)`,`c) p = h/λ = 1,33×10⁻²⁷ kg·m/s`],
['P4 (práctica)','p',`Lente convergente. s (cm): 39,0; 41,9; 49,3; 59,9; 68,5. s′ (cm): 64,3; 58,6; 48,8; 40,6; 37,8.
a) Explica el montaje. b) Representa 1/s′ frente a 1/s y determina la potencia.`,`b) P = 4,1 dioptrías`],
['P5','g',`Marte tiene 0,107 veces la masa y 0,533 veces el radio de la Tierra. Calcula: a) el tiempo de caída de un objeto desde 50 m; b) la velocidad de escape.
Datos: g = 9,81 m/s²; R_T = 6,37×10⁶ m.`,`a) t = 5,2 s (g_Marte = 3,7 m/s²)
b) v = 5,01×10³ m/s`],
['P6','e',`Dos cargas de 3 nC están fijas en (2,0) y (−2,0) y una de −6 nC en (0,−1), en metros.
a) Calcula el campo en (0,1). b) Una carga de 1 μC se suelta en (0,1). ¿Llega al origen? Calcula su energía cinética allí.
Dato: K = 9×10⁹.`,`a) E = −8,7 j N/C
b) E_c = 2,42×10⁻⁵ J`],
['P7','m',`Se reciben 100 g de un isótopo; en 2 h se desintegra el 20 %. Calcula: a) la constante radiactiva; b) el período de semidesintegración y la masa a las 20 h.`,`a) λ = 0,112 h⁻¹ = 3,1×10⁻⁵ s⁻¹
b) T½ = 6,19 h; m = 10,7 g`],
['P8','p',`Un rayo de 4,3×10¹⁴ Hz incide desde el aire en una lámina de vidrio (n = 1,4) a 30° de la normal. Calcula: a) la longitud de onda dentro del vidrio; b) el ángulo de refracción. (c = 3×10⁸ m/s)`,`a) λ = 4,9×10⁻⁷ m
b) r = 20,9°`]]},
{t:'Madrid',y:2025,c:'Modelo',src:[['Modelo y soluciones (UPM)','https://upm.es/gsfs/SFS20584']],q:[
['P1','g',`Se cuelgan masas de un muelle. En la Tierra, con 2 kg se alarga 20 cm; en un planeta desconocido, con 2 kg se alarga 6 cm (relación lineal; las gráficas están en el original).
a) Halla la constante del muelle (g = 10 m/s²). b) Determina g en el planeta. c) Si su radio es 3,5×10³ km, calcula su masa. G = 6,67×10⁻¹¹.`,`a) k = 100 N/m
b) g = 3 m/s²
c) M = 5,51×10²³ kg`],
['P2.A','e',`Cargas Q₁ = 4 nC en (0,0), Q₂ = −2 nC en (2, 2√3) y Q₃ = −4 nC en (4,0), en cm.
a) Fuerza total sobre Q₃. b) Energía electrostática de la distribución. K = 9×10⁹.`,`a) F = (−6,75×10⁻⁵ i − 3,90×10⁻⁵ j) N
b) E = −3,6×10⁻⁶ J`],
['P2.B','e',`Un hilo paralelo al eje x por (0,0,2) cm lleva 5 A en sentido +x; otro por (0,2,0) cm lleva 3 A en sentido −x.
a) Campo magnético en el origen. b) Fuerza por unidad de longitud entre ambos. μ₀ = 4π×10⁻⁷.`,`a) B = (5×10⁻⁵ j + 3×10⁻⁵ k) T
b) F/L = 1,06×10⁻⁴ N/m, repulsiva`],
['P3.A','o',`Dos fuentes sonoras separadas 8 m suman 50 W. A 2 m de la primera, sobre el segmento que las une, I = 7,3×10⁻¹ W/m².
a) Halla las potencias. b) Nivel de intensidad en el punto medio. I₀ = 10⁻¹² W/m².`,`a) P₁ = 35 W; P₂ = 15 W
b) 114 dB`],
['P3.B','p',`Un espejo convexo forma, de un objeto a 12 cm, una imagen de la cuarta parte de tamaño.
a) Posición de la imagen y radio del espejo. b) Diagrama de rayos.`,`a) s′ = 3 cm; R = 8 cm
b) Imagen virtual, derecha y menor`],
['P4.A','m',`Un protón (energía en reposo 938,2 MeV) se acelera al 75 % de c. Determina: a) su masa en reposo; b) su energía cinética.
c = 3×10⁸ m/s; e = 1,6×10⁻¹⁹ C.`,`a) m₀ = 1,67×10⁻²⁷ kg
b) E_c = 7,69×10⁻¹¹ J = 480,8 MeV`],
['P4.B','m',`Homer se come n uvas con ²³¹Th; 8 h después su actividad es 1,19×10⁶ Bq. Cada uva tenía 1,50×10⁻¹² g de ²³¹Th.
a) Vida media y actividad inicial de una uva. b) Número de uvas.
M = 231 u; N_A = 6,02×10²³; T½ = 25,5 h.`,`a) τ = 36,82 h = 1,33×10⁵ s; A₀ = 2,95×10⁴ Bq
b) 50 uvas`]]},
{t:'Madrid',y:2022,c:'Modelo',src:[['Modelo y soluciones (UPM)','https://www.upm.es/sfs/Rectorado/Vicerrectorado%20de%20Alumnos/Acceso/BachilleratoLOMCE/Modelos/22%20F%C3%8DSICA.pdf']],q:[
['A.1','g',`La distancia Tierra–Sol varía entre 1,52×10¹¹ m (afelio) y 1,47×10¹¹ m (perihelio).
a) Trabajo del campo del Sol sobre la Tierra del afelio al perihelio. b) Si E_m = −2,65×10³³ J, velocidad máxima.
G = 6,67×10⁻¹¹; M_T = 5,97×10²⁴ kg; M_S = 1,99×10³⁰ kg.`,`a) W = 1,77×10³² J
b) v = 3,03×10⁴ m/s`],
['A.2','o',`Onda y = A·cos(ωt − kx + φ) hacia +x a 4/3 m/s. En t = 1 s, x = 1 m: aceleración −32π² cm/s² y elongación +2 cm. En t = 0, x = 0: desplazamiento máximo de −2 cm.
a) ω y k. b) Amplitud y fase inicial.`,`a) ω = 4π rad/s; k = 3π m⁻¹
b) A = 2 cm; φ = π rad`],
['A.3','e',`Dos hilos paralelos al eje z con 2 A: el hilo 1 pasa por (0, a), sentido −z, y el 2 por (2a, 0), sentido +z (según la figura); a = 20 cm.
a) Campo en el origen. b) Fuerza por unidad de longitud del hilo 1 sobre el 2.`,`a) B = −10⁻⁶(2i + j) T
b) F₁₂ = 8×10⁻⁷(2i − j) N/m, repulsiva`],
['A.4','p',`Objeto a la izquierda de una lente convergente. Calcula el aumento lateral y traza los rayos si se sitúa a: a) un tercio de la focal; b) tres veces la focal.`,`a) A = 1,5 (virtual, derecha)
b) A = −0,5 (real, invertida)`],
['A.5','m',`Con luz de 120 nm el potencial de frenado de un metal es 7,2 V; con 1,67×10¹⁵ Hz es 3,8 V.
a) Determina h. b) Trabajo de extracción (eV) y frecuencia umbral. c = 3×10⁸; e = 1,6×10⁻¹⁹.`,`a) h = 6,55×10⁻³⁴ J·s
b) W = 3,03 eV; ν₀ = 7,42×10¹⁴ Hz`],
['B.1','g',`Experimento tipo Cavendish: la esfera A (masa m) y las esferas B y C (masa M) forman un triángulo rectángulo de catetos AB = d y BC = D.
a) Relación entre D y d para que la fuerza de C sobre A sea la décima parte de la de B. b) Con M = 10 kg y fuerza de B igual a la milmillonésima parte del peso de A, halla d. M_T = 5,97×10²⁴ kg; R_T = 6,37×10⁶ m.`,`a) D = 3d
b) d = 0,26 m`],
['B.2','o',`En el centro de un circo hay un sonómetro. Un faquir a 5 m grita y marca 80 dB; un espectador (fila circular centrada) marca 73,98 dB; todo el público a la vez, 90,97 dB. Todos gritan con igual potencia.
a) Potencia del grito. b) Distancia al público y número de personas. I₀ = 10⁻¹² W/m².`,`a) P = 3,14×10⁻² W
b) r = 10 m; 50 personas`],
['B.3','e',`Una espira cuadrada de 30 cm de lado entra a 3 cm/s en una región con B = 10⁻³ k T.
a) Representa la f.e.m. frente al tiempo. b) Con R = 10 Ω, intensidad máxima y sentido.`,`a) |ε| = 9×10⁻⁶ V de 0 a 10 s; después, 0
b) I = 9×10⁻⁷ A, sentido horario`],
['B.4','p',`Dos rayos monocromáticos inciden desde el aire a 40° sobre un vidrio de 20 cm (n₁ = 1,61; n₂ = 1,67).
a) Distancia entre ambos a la salida. b) Si f₁ = 4,21×10¹⁴ Hz, longitud de onda en el vidrio.`,`a) 0,37 cm
b) λ₁ = 441 nm`],
['B.5','m',`Una empuñadura con 25 g de carbono muestra 5,2 Bq de ¹⁴C. En seres vivos hay 1,3×10⁻¹² átomos de ¹⁴C por cada ¹²C; T½ = 5730 años.
a) Actividad al cortar la rama. b) Antigüedad. N_A = 6,02×10²³.`,`a) A₀ = 6,28 Bq
b) 1562 años`]]},
{t:'País Vasco',y:2025,c:'Ordinaria',src:[['Examen (EHU)',EH+'fisica-examen-ord-2025'],['Solucionario (EHU)',EH+'fisica-solucionario-ord-2025']],q:[
['A1','g',`Un satélite Galileo de 700 kg está en órbita circular a altura H.
1) Explica cómo obtener H a partir de v. 2) Para H = 23222 km, calcula v. 3) Energía para llevarlo a la órbita. 4) Período.
G = 6,67×10⁻¹¹; M_T = 5,98×10²⁴ kg; R_T = 6370 km.`,`1) H = G·M_T/v² − R_T
2) v = 3,671 km/s
3) E = 3,91×10¹⁰ J
4) T = 5,06×10⁴ s ≈ 14,06 h`],
['B1','e',`Dos conductores paralelos separados 0,06 m llevan 9 A y 15 A en el mismo sentido. Explica campos y fuerzas. Calcula el campo en el punto medio y a qué distancia del de 9 A se anula. μ₀ = 4π×10⁻⁷.`,`Los conductores se atraen.
Punto medio: B = 4×10⁻⁵ T
Se anula a 0,0225 m del conductor de 9 A`],
['B2','e',`Cargas +5 nC en (−4,0) cm y −5 nC en (4,0) cm. Determina potencial y campo en: 1) el origen; 2) (0,3) cm. K = 9×10⁹.`,`1) V = 0; E = 56250 i N/C
2) V = 0; E = 28800 i N/C`],
['C1','p',`Un objeto de 1 cm está a 25 cm de un espejo cóncavo de 50 cm de focal. 1) Traza los rayos. 2) Posición y tamaño de la imagen.`,`Imagen virtual, derecha y ampliada, a 50 cm detrás del espejo; tamaño 2 cm`],
['C2','o',`Onda y = 3·sen(kx − 200πt + φ₀) cm, v = 400 m/s. y(0,0) = 1,5 cm y la velocidad de oscilación es positiva.
1) k y φ₀. 2) Aceleración máxima.`,`1) k = π/2 rad/m; φ₀ = 5π/6
2) a_máx = 1,18×10⁴ m/s²`],
['D1','m',`Sobre potasio (W = 2,29 eV) incide radiación de 0,2×10⁻⁶ m.
1) ¿Hay efecto fotoeléctrico? Velocidad de los electrones y frecuencia umbral. 2) Diferencia de potencial para que no lleguen a una placa.
h = 6,6×10⁻³⁴; c = 3×10⁸; qₑ = 1,6×10⁻¹⁹; mₑ = 9,1×10⁻³¹.`,`1) Sí. v ≈ 1,2×10⁶ m/s; ν₀ ≈ 5,5×10¹⁴ Hz
2) V ≈ 3,9 V`],
['D2','m',`Con λ = 700 nm un metal emite electrones de E_c máx 0,45 eV. Con otra λ, 1,49 eV. Calcula: 1) la frecuencia en la segunda medida; 2) la frecuencia umbral.
qₑ = 1,6×10⁻¹⁹ C; c = 3×10⁸ m/s.`,`1) ν = 6,79×10¹⁴ Hz
2) ν₀ = 3,20×10¹⁴ Hz`,`el solucionario usa h = 6,63×10⁻³⁴ J·s, que no figura en los datos del enunciado.`]]},
{t:'País Vasco',y:2025,c:'Extraordinaria',src:[['Examen (EHU)',EH+'fisica-examen-extraord-2025'],['Solucionario (EHU)',EH+'fisica-solucionario-extraord-2025']],q:[
['A1','g',`Un satélite de 400 kg está en órbita circular a una altura h donde la gravedad es un tercio de la superficial.
1) ¿Hace falta trabajo para mantenerlo en órbita? 2) Características de la órbita. 3) Altura h. 4) Período y energía mecánica.
g = 9,8 m/s²; R_T = 6,4×10⁶ m.`,`1) No: la fuerza es perpendicular al desplazamiento
3) h = R_T(√3 − 1) = 4,68×10⁶ m
4) T = 1,158×10⁴ s ≈ 3,22 h; E = −7,25×10⁹ J`],
['B1','e',`Bobina de 50 espiras de 0,05 m de radio con flujo máximo; B(t) = 0,5t + 0,8t² (SI).
1) Flujo en función del tiempo. 2) F.e.m. en t = 10 s.`,`1) Φ = 0,196t + 0,314t² Wb
2) ε = −6,48 V`],
['B2','e',`Cargas q_A y q_B separadas 1 m, con |q_A| = 3|q_B|. ¿Dónde está en equilibrio una tercera carga positiva si: 1) tienen el mismo signo; 2) signos opuestos? 3) ¿Se anula el potencial en esos puntos?`,`1) Entre ambas, a 0,63 m de A y 0,37 m de B
2) Fuera, a 1,37 m de B y 2,37 m de A
3) No en ninguno de los dos casos`],
['C1','p',`Luz de 5×10¹⁴ Hz pasa de n₁ = 1,7 a n₂ = 1,3 con 25° de incidencia.
1) Ángulo de refracción. 2) Longitud de onda en el segundo medio. 3) Ángulo crítico. c = 3×10⁸ m/s.`,`1) 33,5°
2) 462 nm
3) 49,9°`],
['C2','o',`Partícula en MAS con E = 3×10⁻⁵ J y fuerza máxima 1,5×10⁻³ N.
1) Amplitud. 2) Con T = 2 s y x₀ = 2 cm: frecuencia angular, fase inicial y ecuación.`,`1) A = 4 cm
2) ω = π rad/s; φ₀ = π/3; x(t) = 0,04·cos(πt + π/3) m`],
['D1','m',`Luz de 400 nm sobre cerio (W = 1,8 eV). Calcula: 1) E_c máxima; 2) frecuencia umbral; 3) ¿qué cambia con 800 nm?
c = 3×10⁸; h = 6,63×10⁻³⁴; qₑ = 1,6×10⁻¹⁹.`,`1) 2,09×10⁻¹⁹ J
2) 4,34×10¹⁴ Hz (λ₀ = 691 nm)
3) No hay efecto fotoeléctrico; el umbral no cambia`],
['D2','m',`Con λ₁ = 200 nm el potencial de frenado es 2 V; con una λ un 20 % mayor, 1 V. Obtén: 1) h; 2) el trabajo de extracción. c = 3×10⁸; qₑ = 1,6×10⁻¹⁹.`,`1) h = 6,4×10⁻³⁴ J·s
2) 6,4×10⁻¹⁹ J = 4,00 eV`]]},
{t:'Cataluña',y:2024,c:'Ordinaria',src:[['Examen en catalán (copia en El Nacional)','https://elnacional.cat/uploads/s1/47/52/65/73/selectivitat-2024-examen-fisica.pdf'],['Pauta oficial de corrección (copia)','https://elnacional.cat/uploads/s1/47/52/65/70/selectivitat-2024-correccio-fisica.pdf']],q:[
['P1','g',`(Traducido del catalán) El satélite MPO de la misión BepiColombo orbita Mercurio con radio 3360 km.
a) Deduce la velocidad orbital, calcúlala y di cuántas vueltas da en un año terrestre. b) Deduce la energía mecánica en órbita circular. Con 4,5×10⁹ J disponibles, ¿qué masa máxima puede tener para escapar?
G = 6,67×10⁻¹¹; M = 3,285×10²³ kg; año = 365,25 días.`,`a) v = 2,55×10³ m/s; 3816 vueltas
b) E = −GMm/2r; m máx = 1,38×10³ kg`],
['P2','o',`(Traducido) Una masa de 0,5 kg cuelga de un muelle y otra gira en un disco vertical a 6,41 rad/s, a 19 cm del centro. Sus sombras siguen el mismo MAS; en t = 0 están en el punto más bajo.
a) Ecuación de la posición, constante del muelle y energía mecánica. b) Velocidad y energía cinética frente al tiempo; representa las energías frente a la posición.`,`a) y = 0,19·cos(6,41t + π) m; k = 20,54 N/m; E = 0,371 J
b) v = −1,218·sen(6,41t + π) m/s; E_c = 0,371·sen²(6,41t + π) J; E_p = 10,27y² J`],
['P3','e',`(Traducido) Cerca de la superficie terrestre hay un campo de 150 N/C debido a su carga negativa.
a) Dibuja el campo y calcula la carga. b) Fuerza sobre un electrón; masa y diámetro de una gota de agua con un electrón extra que quede en equilibrio.
R_T = 6,37×10⁶ m; ρ = 10³ kg/m³; |e| = 1,602×10⁻¹⁹; g = 9,81.`,`a) Q = −6,77×10⁵ C
b) F = 2,40×10⁻¹⁷ N; m = 2,45×10⁻¹⁸ kg; d = 167 nm`],
['P4','e',`(Traducido) Por un pararrayos circulan hasta 100 kA.
a) Campo magnético máximo a 10 cm; dibuja corriente y líneas. b) Representa B entre 10 y 50 cm. Fuerza sobre un electrón a 10 cm que se mueve a 10³ m/s paralelo al pararrayos, hacia tierra.
μ₀ = 4π×10⁻⁷; |e| = 1,602×10⁻¹⁹.`,`a) B = 0,2 T
b) F = 3,2×10⁻¹⁷ N, hacia el pararrayos`],
['P5','o',`(Traducido) A 50 m, la explosión de un cohete en el suelo se oye a 100 dB.
a) Potencia sonora y energía si dura 0,03 s. b) Otro igual, que explota en la vertical, se oye a 90 dB: calcula la altura, y el nivel si explotan dos a la vez allí.
I₀ = 10⁻¹² W/m².`,`a) P = 314 W; E = 9,42 J
b) h = 150 m; 103 dB`],
['P6','m',`(Traducido) El ²¹⁰Po (Z = 84, T½ = 138 días) emite α y da plomo estable.
a) Escribe la desintegración; con 1,66×10¹⁴ Bq/g, actividad de 5 mg a la semana. b) Se acerca un electrón a 0,6×10⁻¹⁰ m de la partícula α y luego otro al lado opuesto. Trabajo del campo en cada paso y energía potencial final.`,`a) ²¹⁰Po → ⁴He + ²⁰⁶Pb; A = 8,01×10¹¹ Bq
b) W₁ = 7,69×10⁻¹⁸ J; W₂ = 5,77×10⁻¹⁸ J; U = −1,346×10⁻¹⁷ J`],
['P7','m',`(Traducido) Un metal presenta efecto fotoeléctrico con λ ≤ 650 nm.
a) Trabajo de extracción y potencial de frenado con 300 nm. b) Velocidad de los electrones en función de λ; con 500 nm, velocidad y longitud de De Broglie.
c = 3×10⁸; |e| = 1,602×10⁻¹⁹; mₑ = 9,11×10⁻³¹; h = 6,626×10⁻³⁴.`,`a) W = 3,06×10⁻¹⁹ J = 1,91 eV; V = 2,23 V
b) v(500 nm) = 4,59×10⁵ m/s; λ = 1,58 nm`,`en b) la pauta parece tener un error de cálculo: con sus mismos datos sale v ≈ 4,48×10⁵ m/s y λ ≈ 1,62 nm.`]]}
];
