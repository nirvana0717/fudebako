# sel.py 出力 横 枚 名前…（/tmp/s から ならべる）
import sys
from PIL import Image
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);I=[Image.open(f'/tmp/s/{n}.png').convert('RGB') for n in sys.argv[4:]];h=int(I[0].height*w/I[0].width)
S=Image.new('RGB',(c*w,-(-len(I)//c)*h))
for i,m in enumerate(I):S.paste(m.resize((w-4,h-4),Image.LANCZOS),(i%c*w,i//c*h))
S.save(f'/tmp/s/{o}.png')
