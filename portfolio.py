from pathlib import Path
import io, json, qrcode, pymupdf, zxingcpp
from PIL import Image
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import ImageReader
from reportlab.lib.colors import HexColor
projects, company = [json.loads(Path("src/"+f+".json").read_text(encoding="utf8")) for f in ("projects","company")]
qrcode.make(company["url"]+"/").save("public/qr.png")
assert zxingcpp.read_barcode(Image.open("public/qr.png").convert("RGB")).text == company["url"]+"/"
Path("public/MSV.vcf").write_bytes(("\r\n".join(["BEGIN:VCARD","VERSION:3.0","FN:"+company["brand"],"N:Construction;MSV;;;","ORG:"+company["brand"],"TEL;TYPE=CELL:"+company["phone"],"URL:"+company["url"],"END:VCARD",""])).encode())
pdf=Canvas("public/portfolio.pdf",pagesize=(600,800))
pdf.setTitle(company["brand"]+" | Completed projects")
def text(x,y,s,size=11,color="#182432",bold=False):
 pdf.setFillColor(HexColor(color))
 pdf.setFont("Helvetica-Bold" if bold else "Helvetica",size)
 pdf.drawString(x,y,s)
def card(y):
 pdf.setFillColor(HexColor("#0d192b"))
 pdf.rect(0,y,600,240,fill=1,stroke=0)
 for i,h in enumerate([26,38,31]):
  pdf.setFillColor(HexColor("#9ac8ff"));pdf.rect(38+i*10,y+161,6,h,fill=1,stroke=0)
 text(84,y+164,company["brand"],28,"#ffffff",True)
 text(38,y+123,"  /  ".join(a[0] for a in company["services"]),12,"#bdd6f4")
 text(38,y+100,company["onlinePlanning"][0],12,"#bdd6f4")
 text(38,y+51,"Call or WhatsApp   "+company["phone"],16,"#ffffff",True)
 text(38,y+26,company["url"],10,"#bdd6f4")
 pdf.drawImage("public/qr.png",437,y+55,130,130)
card(560)
text(38,496,"Completed buildings",33,bold=True)
text(38,468,"Nine projects   /   Residential buildings, apartments and duplex homes")
for i,p in enumerate(projects):
 im=Image.open("public/"+p["images"][0])
 im.thumbnail((330,330))
 jpeg=io.BytesIO();im.save(jpeg,"JPEG",quality=85);jpeg.seek(0)
 x=38+(i%3)*178;y=323-(i//3)*144
 pdf.drawImage(ImageReader(jpeg),x,y,163,132,preserveAspectRatio=True)
pdf.showPage()
for i,p in enumerate(projects):
 text(38,751,"MSV   /   RESIDENTIAL PORTFOLIO",10,"#305988",True)
 text(520,751,f"{i+1:02}   /   09",10)
 text(38,699,p["title"].replace("·","/"),24,bold=True)
 pdf.drawImage("public"+p["original"],38,210,524,463,preserveAspectRatio=True)
 area=("Land area" if p["areaKind"] else "Area")+f'  {p["squareFeet"]:,} sq. ft.'+(" (half ground)" if p["areaKind"] else "")
 details=[area,p["bhk"] and str(p["bhk"])+" BHK",p["floors"] and str(p["floors"])+" floor"+("s" if p["floors"]==2 else ""),p["terrace"] and "Terrace"]
 text(38,175,"   /   ".join(filter(bool,details)),14,bold=True)
 features=[p["internalStairs"] and "Internal staircase",p["parking"] and "Full ground-floor parking",p["liftAvailable"] and "Lift"]
 text(38,150,"   /   ".join(filter(bool,features)),13)
 text(38,107,p["exterior"][0][0],10)
 text(38,44,company["phone"]+"     /     View this project online",12,"#305988",True)
 pdf.linkURL(company["url"]+"/projects/"+p["slug"],(38,25,370,67))
 pdf.showPage()
pdf.save()
doc=pymupdf.open("public/portfolio.pdf")
assert len(doc)==10
for i,p in enumerate(projects): assert str(f'{p["squareFeet"]:,}') in doc[i+1].get_text()
doc[0].get_pixmap(matrix=pymupdf.Matrix(2,2),clip=pymupdf.Rect(0,0,600,240)).save("public/MSV.png")
assert zxingcpp.read_barcode(Image.open("public/MSV.png")).text==company["url"]+"/"
for i in [0,2]:doc[i].get_pixmap(matrix=pymupdf.Matrix(.5,.5)).save(f".local/page{i}.png")
