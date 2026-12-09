// Base redonda com nome em relevo para bonecos.
// openscad -o base.stl -D 'nome="LÍBERO"' -D 'diametro=50' base_nome.scad
nome      = "NOME";
diametro  = 50;    // mm
altura    = 5;     // mm
chanfro   = 1.2;   // borda arredondada
letra     = 6;     // altura da letra (mín. 5 mm no FDM)
relevo    = 0.8;   // mm
fonte     = "Liberation Sans:style=Bold";
$fn = 128;

module base() {
  hull() {
    cylinder(h = altura - chanfro, d = diametro);
    translate([0, 0, chanfro]) cylinder(h = altura - chanfro, d = diametro - 2 * chanfro);
  }
}

module texto_frontal() {
  // texto curvado na lateral frontal da base
  n = len(nome);
  passo = letra * 0.78 / (diametro / 2) * 180 / PI; // graus por letra
  for (i = [0 : n - 1]) {
    ang = -90 + (i - (n - 1) / 2) * passo;
    rotate([0, 0, ang])
      translate([diametro / 2 - 0.2, 0, altura / 2])
        rotate([90, 0, 90])
          linear_extrude(relevo + 0.2)
            text(nome[i], size = letra, font = fonte, halign = "center", valign = "center");
  }
}

union() { base(); texto_frontal(); }
