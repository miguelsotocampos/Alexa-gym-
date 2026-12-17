/* Banco de datos. Para cambiar ejercicios o splits, edita solo este archivo
   y después sube el número de VERSION en sw.js. */
// id: [básico?, ejercicio principal, variante, variante]
const EX = {
 press:[1,"Press de banca con barra","Press con mancuernas","Press en máquina"],
 inclinado:[1,"Press inclinado con mancuernas","Press inclinado en Smith","Lagartijas con pies elevados"],
 militar:[1,"Press militar con barra","Press de hombro con mancuernas","Press de hombro en máquina"],
 aperturas:[0,"Aperturas en máquina","Aperturas con mancuernas","Cruce de poleas"],
 laterales:[0,"Elevaciones laterales","Laterales en polea","Laterales con liga"],
 triceps:[0,"Extensión de tríceps en polea","Press francés","Fondos en banco"],
 jalon:[1,"Jalón al pecho","Dominadas asistidas","Jalón con liga"],
 remo:[1,"Remo en polea baja","Remo con barra","Remo con mancuerna"],
 facepull:[0,"Face pull","Pájaros con mancuernas","Face pull con liga"],
 curl:[0,"Curl con barra","Curl con mancuernas","Curl en polea"],
 martillo:[0,"Curl martillo","Curl martillo con cuerda","Curl con liga"],
 sentadilla:[1,"Sentadilla con barra","Sentadilla en Smith","Sentadilla goblet"],
 rumano:[1,"Peso muerto rumano con barra","Rumano con mancuernas","Buenos días"],
 hip:[1,"Hip thrust con barra","Hip thrust en máquina","Puente de glúteo con mancuerna"],
 prensa:[1,"Prensa de pierna","Sentadilla hack","Sentadilla frontal"],
 zancada:[0,"Sentadilla búlgara","Desplantes caminando","Subidas al banco"],
 extension:[0,"Extensión de cuádriceps","Sentadilla sissy asistida","Sentadilla española con liga"],
 femoral:[0,"Curl femoral en máquina","Curl nórdico","Curl femoral con mancuerna"],
 pantorrilla:[0,"Pantorrilla en máquina","Pantorrilla en prensa","Pantorrilla de pie con mancuerna"],
 abdominal:[0,"Crunch en polea","Crunch en el piso","Elevación de piernas"],
 plancha:[0,"Plancha","Plancha lateral","Bicho muerto"]
};
const DIAS = {
 fullA:["Cuerpo completo A","sentadilla press remo rumano laterales curl plancha"],
 fullB:["Cuerpo completo B","prensa militar jalon hip inclinado triceps abdominal"],
 fullC:["Cuerpo completo C","hip inclinado remo sentadilla facepull martillo pantorrilla"],
 torsoA:["Torso A","press remo militar jalon curl triceps laterales"],
 torsoB:["Torso B","inclinado jalon militar remo laterales facepull curl triceps"],
 piernaA:["Pierna A","sentadilla rumano prensa femoral pantorrilla abdominal"],
 piernaB:["Pierna B","hip sentadilla zancada femoral extension pantorrilla plancha"],
 empuje:["Empuje","press militar inclinado laterales triceps aperturas"],
 tiron:["Tirón","jalon remo facepull curl martillo abdominal"],
 pierna:["Pierna","sentadilla rumano prensa femoral pantorrilla extension"],
 suave:["Recuperación activa","plancha abdominal"]
};
// Semana de lunes a domingo según los días elegidos (null = descanso)
const SPLITS = {
 3:["fullA",null,"fullB",null,"fullC",null,null],
 4:["torsoA","piernaA",null,"torsoB","piernaB",null,null],
 5:["torsoA","piernaA","empuje",null,"tiron","pierna",null],
 6:["empuje","tiron","pierna","empuje","tiron","pierna",null],
 7:["empuje","tiron","pierna","empuje","tiron","pierna","suave"]
};
// básico / accesorio: [series, repeticiones, descanso en segundos]
const METAS = {
 hipertrofia:{n:"Hipertrofia",b:[4,"6–10",120],a:[3,"10–15",75],cardio:0},
 grasa:{n:"Bajar grasa",b:[3,"8–12",75],a:[3,"12–15",45],cardio:15},
 fuerza:{n:"Fuerza",b:[5,"3–6",180],a:[3,"8–10",90],cardio:0}
};
