# How Bible names are said (US church usage), where the voice's own guess is wrong.
SAY = dict(x.split('=') for x in """
Israel=ˈɪzɹiəl Pilate=pˈaɪlət Judea=dʒuːdˈiːə Judean=dʒuːdˈiːən Sheol=ʃˈiːoʊl Capernaum=kəpˈɜːniəm Zechariah=zˌɛkəɹˈaɪə
Magdalene=mˈæɡdəlˌiːn Solomon=sˈɑːləmən Sadducees=sˈædʒəsˌiːz Levi=lˈiːvaɪ Caiaphas=kˈaɪəfəs Bethlehem=bˈɛθləhˌɛm
Beelzebul=biˈɛlzᵻbˌʌl Hosanna=hoʊzˈænə Sanhedrin=sænhˈiːdɹən Ephraim=ˈiːfɹiəm Herodias=hɛɹˈoʊdiəs Jairus=dʒˈaɪɹəs
Nathanael=nəθˈænjəl Noah=nˈoʊə Sodom=sˈɑːdəm Manasseh=mənˈæsə Lebanon=lˈɛbənən Arimathea=ˌæɹᵻməθˈiːə Alphaeus=ælfˈiːəs
Galilean=ɡˌælᵻlˈiːən Galileans=ɡˌælᵻlˈiːənz Zacchaeus=zækˈiːəs Philistia=fᵻlˈɪstiə Simeon=sˈɪmiən Cana=kˈeɪnə
Bethphage=bˈɛθfədʒi Nazarene=nˌæzɚɹˈiːn Cyrene=saɪɹˈiːni Golgotha=ɡˈɑːlɡəθə Herodians=hɛɹˈoʊdiənz Canaan=kˈeɪnən
Canaanite=kˈeɪnənˌaɪt Canaanites=kˈeɪnənˌaɪts Gennesaret=ɡᵻnˈɛsɚɹət Gerasenes=ɡˈɛɹəsˌiːnz Gadarenes=ɡˈædɚɹˌiːnz Rahab=ɹˈeɪhæb
Zerubbabel=zɚɹˈʌbəbəl Shealtiel=ʃiˈæltiəl Eliakim=ᵻlˈaɪəkˌɪm Obed=ˈoʊbɛd Boaz=bˈoʊæz Nahshon=nˈɑːʃɑːn Amminadab=əmˈɪnədˌæb
Hezron=hˈɛzɹən Perez=pˈɛɹɛz Tiberias=taɪbˈɪɹiəs Tiberius=taɪbˈɪɹiəs Siloam=saɪlˈoʊəm Abijah=əbˈaɪdʒə Zebulun=zˈɛbjələn
Naphtali=nˈæftəlaɪ Decapolis=dᵻkˈæpəlɪs Caesarea=sˌɛsəɹˈiːə Philippi=fᵻlˈɪpaɪ Eli=ˈiːlaɪ Thaddaeus=θˈædiəs Bartimaeus=bˌɑːɹtᵻmˈiːəs
Timaeus=taɪmˈiːəs Rabboni=ɹæbˈoʊnaɪ Chorazin=koʊɹˈeɪzᵻn Sihon=sˈaɪhɑːn Joses=dʒˈoʊsiːz Shechem=ʃˈɛkəm Succoth=sˈʌkəθ
Gilead=ɡˈɪliəd Melchi=mˈɛlkaɪ Mattathias=mˌætəθˈaɪəs Gethsemane=ɡɛθsˈɛməni Salome=səlˈoʊmi Rehoboam=ɹˌiːəbˈoʊəm
Jeroboam=dʒˌɛɹəbˈoʊəm Asa=ˈeɪsə Jehoshaphat=dʒᵻhˈɑːʃəfˌæt Joram=dʒˈɔːɹəm Jotham=dʒˈoʊθəm Ahaz=ˈeɪhæz Amon=ˈeɪmən
Jeconiah=dʒˌɛkənˈaɪə Abiud=əbˈaɪəd Azor=ˈeɪzɔːɹ Zadok=zˈeɪdɑːk Achim=ˈeɪkᵻm Eliud=ᵻlˈaɪəd Eleazar=ˌɛliˈeɪzɚ Eloi=ˈiːloʊˌaɪ
Rachel=ɹˈeɪtʃəl Archelaus=ˌɑːɹkᵻlˈeɪəs Idumea=ˌɪdʒuːmˈiːə Boanerges=bˌoʊənˈɜːdʒiːz Ninevites=nˈɪnəvˌaɪts Dathan=dˈeɪθən
Abiram=əbˈaɪɹəm Baal=bˈeɪəl Peor=pˈiːɔːɹ Phinehas=fˈɪniəs Mizar=mˈaɪzɑːɹ Agur=ˈeɪɡɚ Jakeh=dʒˈeɪkə Ithiel=ˈɪθiəl
Ishmaelites=ˈɪʃmiəlˌaɪts Gebal=ɡˈiːbəl Amalek=ˈæməlˌɛk Sisera=sˈɪsɚɹə Jabin=dʒˈeɪbᵻn Kishon=kˈaɪʃɑːn Zebah=zˈiːbə
Zalmunna=zælmˈʌnə Ephrathah=ˈɛfɹəθə Jaar=dʒˈeɪɚ Pontius=pˈɑːnʃəs Ituraea=ˌɪtʃəɹˈiːə Abilene=ˌæbᵻlˈiːni Heli=hˈiːlaɪ
Amos=ˈeɪməs Nahum=nˈeɪhəm Esli=ˈɛslaɪ Naggai=nˈæɡaɪ Maath=mˈeɪæθ Semein=sˈɛmiən Josech=dʒˈoʊsɛk Joanan=dʒoʊˈænən
Rhesa=ɹˈiːsə Neri=nˈɪɹaɪ Addi=ˈædaɪ Eliezer=ˌɛliˈiːzɚ Jonam=dʒˈoʊnəm Melea=mˈiːliə Arni=ˈɑːɹnaɪ Er=ˈɜː Reu=ɹˈiːuː
Peleg=pˈiːlɛɡ Eber=ˈiːbɚ Shelah=ʃˈiːlə Arphaxad=ɑːɹfˈæksæd Lamech=lˈeɪmɛk Methuselah=mᵻθˈuːzələ Enoch=ˈiːnək Enosh=ˈiːnɑːʃ
Mahalalel=məhˈeɪləlˌɛl Malchus=mˈælkəs Higgaion=hᵻɡˈaɪɑːn Gomorrah=ɡəmˈɔːɹə Meshech=mˈiːʃɛk Kedar=kˈiːdɚ Augustus=ɔːɡˈʌstəs
Quirinius=kwᵻɹˈɪniəs Phanuel=fˈænjuəl Negev=nˈɛɡɛv Ophir=ˈoʊfɚ Zarephath=zˈæɹəfˌæθ Naaman=nˈeɪəmən Cephas=sˈiːfəs
Israelite=ˈɪzɹiəlˌaɪt Israelites=ˈɪzɹiəlˌaɪts Seba=sˈiːbə Emmaus=ᵻmˈeɪəs Cleopas=klˈiːəpəs Clopas=klˈoʊpəs Tamar=tˈeɪmɑːɹ
Tabor=tˈeɪbɚ Melchizedek=mɛlkˈɪzədˌɛk Abba=ˈɑːbə Talitha=tˈælᵻθə Magadan=mˈæɡədˌæn Aenon=ˈiːnən Salim=sˈeɪlᵻm
Syrophoenician=sˌaɪɹoʊfənˈiːʃən Ephphatha=ˈɛfəθə Theophilus=θiˈɑːfᵻləs Sychar=sˈaɪkɑːɹ Philemon=faɪlˈiːmən Job=dʒˈoʊb
Nebuchadnezzar=nˌɛbəkədnˈɛzɚ Mephibosheth=mᵻfˈɪbəʃˌɛθ Habakkuk=həbˈækək Annas=ˈænəs Bethany=bˈɛθəni Barabbas=bəɹˈæbəs
Judas=dʒˈuːdəs Didymus=dˈɪdᵻməs Zerah=zˈɪɹə Matthan=mˈæθən Moab=mˈoʊæb Nain=nˈeɪɪn Meribah=mˈɛɹᵻbə Raca=ɹˈɑːkə Baca=bˈeɪkə
Abiathar=əbˈaɪəθɚ Shem=ʃˈɛm Syria=sˈɪɹiə Assyria=əsˈɪɹiə Jezebel=dʒˈɛzəbˌɛl Selah=sˈiːlə denarii=dᵻnˈɛɹiˌaɪ denarius=dᵻnˈɛɹiəs
""".split())
if __name__ == "__main__":
    from kokoro_onnx.config import MAX_PHONEME_LENGTH
    from kokoro_onnx.tokenizer import Tokenizer
    T = Tokenizer(); print(len(SAY), 'max', MAX_PHONEME_LENGTH)
    bad = {c for v in SAY.values() for c in v if c not in T.vocab}; print('unknown sounds', bad)
    print({k: v for k, v in SAY.items() if any(c in bad for c in v)})
