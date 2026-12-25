import { RARITY_META } from '../data/christmasQuestions';
import type { QuestionItem, RarityKey, ScoreResponse } from '../types/game';

interface TierBank {
  c: string[]; // Very Common (10)
  s: string[]; // Slightly Common (30)
  r: string[]; // Rare (60)
  e: string[]; // Epic (85)
  t: string[]; // One in a Trillion (100)
}

const QUESTION_BANKS: Record<string, TierBank> = {
  'jumper-motif': {
    c: ['santa', 'santa claus', 'reindeer', 'rudolph', 'snowman', 'snowflake', 'tree', 'christmas tree', 'star', 'present', 'gift', 'bell', 'elf'],
    s: ['penguin', 'robin', 'holly', 'mistletoe', 'candy cane', 'bauble', 'ornament', 'gingerbread', 'gingerbread man', 'sleigh', 'stocking', 'wreath', 'tinsel', 'polar bear', 'pudding', 'christmas pudding', 'angel'],
    r: ['pom pom', 'pompom', 'sequin', 'fair isle', 'nutcracker', 'sprout', 'brussels sprout', 'mince pie', 'fairy light', 'led light', 'jingle bell', 'yule log', 'carousel', 'narwhal', 'llama', 'dinosaur', 'sloth', 'pug', 'corgi', 'cardinal', 'snow globe'],
    e: ['krampus', 'partridge', 'poinsettia', 'glitter bow', 'felt flap', 'interactive bell', 'velvet applique', 'tartan patch', 'nordic cross stitch', 'icicle fringe', 'cracked bauble', 'mulled wine mug', 'candelabra', 'walrus', 'puffin', 'badger'],
    t: ['mari lwyd', 'yule cat', 'brentford nuffin', 'victorian robin postman', 'pickle ornament', 'caganer', 'kfc bucket', 'shetland star lace', 'st lucia crown', 'embroidered parsnip'],
  },
  'stocking-filler': {
    c: ['chocolate', 'candy', 'chocolate coin', 'orange', 'tangerine', 'satsuma', 'clementine', 'candy cane', 'sock', 'socks', 'coal', 'toy'],
    s: ['lego', 'card', 'playing cards', 'book', 'lip balm', 'toothbrush', 'soap', 'bath bomb', 'candle', 'mug', 'pen', 'marker', 'puzzle', 'yoyo', 'keychain', 'sticker', 'sweet', 'fudge'],
    r: ['walnut', 'mixed nuts', 'nutcracker', 'marzipan', 'notebook', 'compass', 'harmonica', 'whistle', 'dice', 'bookmark', 'tea', 'hot chocolate', 'slipper', 'magnet', 'mini flashlight', 'deck of cards', 'hand warmers', 'juggling balls'],
    e: ['sugar plum', 'pomander', 'fountain pen', 'kaleidoscope', 'brass spinning top', 'origami paper', 'beehive candle', 'peppermint bark', 'ginger snap', 'wooden dreidel', 'tin soldier', 'wax seal', 'magnifying glass'],
    t: ['chocolate lira', 'nougat de montelimar', 'scrimshaw thimble', 'victorian glass marble', 'dried fig ring', 'silver sixpence', 'cocoa nib jar', 'edible gold leaf', 'antique domino', 'hand carved whistle'],
  },
  'christmas-spice': {
    c: ['cinnamon', 'nutmeg', 'ginger', 'clove', 'vanilla', 'peppermint', 'allspice'],
    s: ['cardamom', 'anise', 'star anise', 'mace', 'mixed spice', 'pumpkin spice', 'coriander', 'orange peel', 'lemon zest', 'brown sugar', 'molasses'],
    r: ['fennel seed', 'black pepper', 'white pepper', 'saffron', 'caraway', 'rosemary', 'thyme', 'bay leaf', 'juniper', 'tonka bean', 'rosewater', 'almond extract', 'cocoa'],
    e: ['mahlab', 'grains of paradise', 'long pepper', 'green cardamom', 'cubeb', 'galangal', 'szechuan pepper', 'pink peppercorn', 'angelica root', 'sumac', 'orange blossom water'],
    t: ['cassia bud', 'voatsiperifery pepper', 'meadowsweet', 'spikenard', 'sweet woodruff', 'black lime', 'mastic resin', 'wild bergamot', 'frankincense tear', 'myrrh resin'],
  },
  'reindeer-rival': {
    c: ['reindeer', 'caribou', 'robin', 'polar bear', 'penguin', 'donkey', 'sheep', 'lamb', 'ox', 'cow', 'camel'],
    s: ['turkey', 'goose', 'dove', 'owl', 'snowy owl', 'fox', 'arctic fox', 'red squirrel', 'wolf', 'rabbit', 'hare', 'partridge', 'swan', 'horse', 'goat', 'mouse'],
    r: ['cardinal', 'wren', 'elk', 'moose', 'seal', 'walrus', 'narwhal', 'badger', 'stoat', 'ermine', 'stag', 'pheasant', 'boar', 'wild boar', 'cat', 'carp'],
    e: ['ptarmigan', 'bullfinch', 'waxwing', 'yule goat', 'snow leopard', 'arctic tern', 'lemming', 'puffin', 'grouse', 'hedgehog', 'dormouse', 'cuckoo', 'capercaillie'],
    t: ['crossbill', 'fieldfare', 'hawfinch', 'musk ox', 'sable', 'pine marten', 'arctic hare', 'snowy plover', 'tundra swan', 'gyrfalcon'],
  },
  'carol-noun': {
    c: ['silent night', 'jingle bells', 'deck the halls', 'o holy night', 'joy to the world', 'away in a manger', 'we wish you a merry christmas', 'hark the herald angels sing', 'o come all ye faithful'],
    s: ['first noel', 'god rest ye merry gentlemen', 'good king wenceslas', 'o little town of bethlehem', 'twelve days of christmas', 'angels we have heard on high', 'we three kings', 'it came upon the midnight clear', 'what child is this', 'o christmas tree'],
    r: ['coventry carol', 'in the bleak midwinter', 'ding dong merrily on high', 'holly and the ivy', 'i saw three ships', 'once in royal davids city', 'good christian men rejoice', 'pat a pan', 'wexford carol', 'gaudete', 'bring a torch jeanette isabella'],
    e: ['sussex carol', 'boars head carol', 'lo how a rose eer blooming', 'es ist ein ros entsprungen', 'personent hodie', 'corpus christi carol', 'sans day carol', 'wassail song', 'down in yon forest', 'gloucestershire wassail'],
    t: ['quem pastores laudavere', 'angelus ad virginem', 'lully lulla thow littel tine child', 'in dulci jubilo', 'puer natus in bethlehem', 'nova nova', 'raggle taggle gypsy carol', 'marigold carol', 'chelmsford carol', 'dipton carol'],
  },
  'side-dish': {
    c: ['mashed potatoes', 'potatoes', 'roast potatoes', 'stuffing', 'gravy', 'cranberry sauce', 'carrots', 'peas', 'brussels sprouts', 'mac and cheese', 'green bean casserole', 'corn', 'bread roll'],
    s: ['parsnips', 'pigs in blankets', 'yorkshire pudding', 'bread sauce', 'red cabbage', 'sweet potato', 'yams', 'cauliflower cheese', 'broccoli', 'creamed spinach', 'asparagus', 'glazed ham', 'coleslaw', 'potato salad'],
    r: ['chestnut stuffing', 'cranberry relish', 'roasted beetroot', 'celeriac mash', 'fennel gratin', 'turnip', 'swede', 'rutabaga', 'spaetzle', 'knodel', 'pierogi', 'potato latkes', 'dauphinoise', 'blini'],
    e: ['janssons temptation', 'janssons frestelse', 'cardoon gratin', 'braised salsify', 'skirret', 'cabbage rolls', 'sarmale', 'farofa', 'bavarian sauerkraut', 'mushroom vol au vent', 'parsnip puree', 'chestnut puree'],
    t: ['rutabaga flummery', 'smoked eel aspic', 'karelian pasty', 'lutefisk butter', 'pickled walnut sauce', 'chestnut farce', 'sea kale', 'crispy scorzonera', 'truffled turnip tart', 'rosehip chutney'],
  },
  'movie-villain': {
    c: ['grinch', 'scrooge', 'ebenezer scrooge', 'wet bandits', 'harry', 'marv', 'hans gruber', 'jack frost', 'krampus'],
    s: ['oogie boogie', 'professor hinkle', 'burgermeister meisterburger', 'scuzzlebutt', 'mr potter', 'henry potter', 'walter hobbs', 'heat miser', 'snow miser', 'bumbles', 'abominable snowman'],
    r: ['balthazar', 'pitch black', 'winter warlock', 'marley', 'jacob marley', 'scrooge mcduck', 'uncle frank', 'buzz', 'brent', 'mister potter', 'catherine', 'mr kruger', 'santa claws'],
    e: ['calvin', 'karl', 'commander vogel', 'eddie', 'sam', 'gremlins', 'stripe', 'finn', 'kathy', 'dr finkelstein', 'mr jingles', 'bachelor number two'],
    t: ['herr drosselmeyer', 'voldemort', 'bill sykes', 'silas', 'count olaf', 'fantom', 'professor moriarty', 'barnabas', 'gargamel', 'maleficent', 'jafar'],
  },
  'tree-ornament': {
    c: ['bauble', 'ornament', 'ball', 'tinsel', 'light', 'fairy lights', 'star', 'angel', 'garland', 'ribbon', 'bow', 'candy cane'],
    s: ['snowflake', 'icicle', 'pinecone', 'bell', 'wooden soldier', 'snowman', 'santa', 'reindeer', 'wreath', 'mini gift', 'photo frame', 'bead garland', 'popcorn string'],
    r: ['pickle', 'christmas pickle', 'glass bird', 'blown glass', 'dried orange', 'cinnamon stick', 'cranberry string', 'origami', 'straw star', 'nutcracker', 'felt mouse', 'velvet bow', 'paper chain', 'music note'],
    e: ['cobweb ornament', 'spider ornament', 'ukrainian egg', 'pysanka', 'lametta', 'finial', 'mercury glass', 'kugels', 'paper star', 'froebel star', 'moravian star', 'beeswax candle', 'gingerbread heart'],
    t: ['gablonz bead spider', 'hessen glass pickle', 'bohemian blown trumpet', 'danish woven heart', 'julehjerte', 'himelli mobile', 'polish pajaki', 'corn dolly star', 'thuringian glass pinecone', 'victorian cornucopia cone'],
  },
  'santa-alias': {
    c: ['santa', 'santa claus', 'father christmas', 'saint nicholas', 'st nick', 'kris kringle', 'papa noel'],
    s: ['pere noel', 'babbo natale', 'weihnachtsmann', 'sinterklaas', 'ded moroz', 'joulupukki', 'julenisse', 'nisse', 'tomte', 'la befana', 'christkind'],
    r: ['papai noel', 'viejito pascuero', 'santa clous', 'agios vasilis', 'mikulas', 'jezisek', 'svaty mikulas', 'olentzero', 'caga tio', 'tio de nadal', 'gwiazdor', 'djed mraz', 'grandfather frost'],
    e: ['jolasveinar', 'yule lads', 'knecht ruprecht', 'belsnickel', 'krampus', 'schmutzli', 'zwarte piet', 'dad frost', 'hoteiosho', 'shengdan laoren', 'pai natal', 'tio nadal', 'karacsony'],
    t: ['fader jul', 'korsnass', 'bozicek', 'dedek mraz', 'shantao', 'babushka', 'snegurochka', 'baba yaga', 'koliada', 'st basil', 'maran', 'jultomten', 'pelznickel'],
  },
  'holiday-dessert': {
    c: ['christmas pudding', 'pudding', 'gingerbread', 'fruitcake', 'yule log', 'buche de noel', 'mince pie', 'sugar cookie', 'apple pie', 'pecan pie', 'pumpkin pie', 'brownie', 'cheesecake'],
    s: ['panettone', 'stollen', 'trifle', 'pavlova', 'eggnog pie', 'shortbread', 'peppermint bark', 'candy cane', 'fudge', 'tiramisu', 'flan', 'plum pudding', 'cinnamon roll', 'gingerbread house'],
    r: ['pandoro', 'kugelhopf', 'lebkuchen', 'speculoos', 'krumkake', 'risalamande', 'coquito cake', 'tres leches', 'turron', 'polvoron', 'galette des rois', 'croquembouche', 'banoffee', 'panforte', 'struffoli'],
    e: ['kutia', 'makowiec', 'bibingka', 'puto bumbong', 'koeksister', 'malva pudding', 'christmas crack', 'pizzelle', 'pfeffernusse', 'basler leckerli', 'christstollen', 'springerle', 'zimtstern', 'vanillekipferl', 'kransekake'],
    t: ['torta del casar', 'bejgli', 'flodni', 'melomakarona', 'kourabiedes', 'vasilopita', 'pashka', 'saffron lussekatter', 'pepparkaka', 'julekake', 'berliner kranz', 'rosenmund', 'figgy duff', 'spotted dick', 'turducken pie'],
  },
  'winter-plant': {
    c: ['pine', 'fir', 'spruce', 'holly', 'mistletoe', 'poinsettia', 'ivy', 'christmas tree'],
    s: ['cedar', 'evergreen', 'juniper', 'rosemary', 'cypress', 'yew', 'christmas cactus', 'amaryllis', 'hellebore', 'snowdrop', 'berry', 'red berry', 'pinecone'],
    r: ['paperwhite', 'christmas rose', 'winterberry', 'blue spruce', 'fraser fir', 'nordmann fir', 'douglas fir', 'balsam fir', 'noble fir', 'camellia', 'cyclamen', 'bay laurel', 'boxwood', 'eucalyptus'],
    e: ['butchers broom', 'ruscus', 'winter jasmine', 'mahonia', 'witch hazel', 'skimmia', 'cotoneaster', 'pyracantha', 'frankincense tree', 'myrrh tree', 'galanthus', 'viburnum', 'garrya'],
    t: ['araucaria', 'norfolk island pine', 'korean fir', 'serbian spruce', 'sarcococca', 'sweet box', 'daphne odora', 'chimonanthus', 'wintersweet', 'parodia', 'schlumbergera', 'ilex verticillata'],
  },
  'christmas-drink': {
    c: ['hot chocolate', 'hot cocoa', 'eggnog', 'mulled wine', 'apple cider', 'champagne', 'prosecco', 'coffee', 'tea', 'wine', 'beer', 'peppermint mocha'],
    s: ['gluhwein', 'glogg', 'spiked cider', 'irish coffee', 'baileys', 'peppermint latte', 'gingerbread latte', 'cranberry punch', 'wassail', 'hot toddy', 'martini', 'white russian', 'snowball'],
    r: ['coquito', 'ponche navideno', 'vin chaud', 'bissap', 'sorrel', 'advocaat', 'tom and jerry', 'posset', 'champurrado', 'atole', 'spiced rum', 'butterbeer', 'maple latte', 'chestnut praline'],
    e: ['feuerzangenbowle', 'gluhmost', 'kinderpunsch', 'julebryg', 'lambswool', 'smoking bishop', 'cola de mono', 'canelazo', 'sabajon', 'rompope', 'ponche crema', 'grzaniec'],
    t: ['bishop punch', 'posset royale', 'syllabub', 'hippocras', 'mead wassail', 'krupnik', 'glogi', 'glühbier', 'eggnog flip', 'aleppo spice punch', 'christmas cordial'],
  },
  'alt-christmas-film': {
    c: ['die hard', 'home alone', 'elf', 'love actually', 'the holiday', 'bad santa', 'scrooged', 'national lampoons christmas vacation', 'gremlins', 'it is a wonderful life', 'its a wonderful life'],
    s: ['batman returns', 'lethal weapon', 'edward scissorhands', 'kiss kiss bang bang', 'iron man 3', 'the family stone', 'four christmases', 'office christmas party', 'jingle all the way', 'eyes wide shut', 'black christmas', 'krampus', 'frozen'],
    r: ['in bruges', 'the holdovers', 'carol', 'fanny and alexander', 'tokyo godfathers', 'tangerine', 'violent night', 'fatman', 'go', 'reindeer games', 'long kiss goodnight', 'trading places', 'brazil', 'green knight', 'rare exports'],
    e: ['silent night deadly night', 'anna and the apocalypse', 'better watch out', 'the ref', 'trapped in paradise', 'mixed nuts', 'just friends', 'happiest season', 'christmas evil', 'dead end', 'p2', 'jack frost 1997'],
    t: ['on her majestys secret service', 'blast of silence', 'the lion in winter', 'mon oncle antoine', 'cash on demand', 'bell book and candle', 'remember the night', 'the shop around the corner', 'desk set', 'metropolitan', 'female trouble'],
  },
  'twelve-days': {
    c: ['partridge', 'partridge in a pear tree', 'turtle doves', 'french hens', 'calling birds', 'gold rings', 'golden rings', 'geese', 'swans', 'maids', 'ladies', 'lords', 'pipers', 'drummers'],
    s: ['pear tree', 'two turtle doves', 'three french hens', 'four calling birds', 'five gold rings', 'six geese a laying', 'seven swans a swimming', 'eight maids a milking', 'nine ladies dancing', 'ten lords a leaping', 'eleven pipers piping', 'twelve drummers drumming'],
    r: ['colly birds', 'collie birds', 'milkmaid', 'leaping lord', 'dancing lady', 'swimming swan', 'laying goose', 'piping piper', 'drumming drummer', 'five golden rings'],
    e: ['turkeys', 'mockingbird', 'blackbird', 'ring', 'hen', 'goose', 'swan', 'dove', 'pipers piping', 'drummers drumming'],
    t: ['collybird', 'four colly birds', 'perch', 'golden ring bird', 'singing hen', 'silver drum', 'trencher', 'bagpipe'],
  },
  'nativity-role': {
    c: ['jesus', 'baby jesus', 'mary', 'joseph', 'shepherd', 'wise men', 'three kings', 'angel', 'star', 'manger', 'donkey', 'sheep', 'ox', 'camel'],
    s: ['stable', 'hay', 'straw', 'gold', 'frankincense', 'myrrh', 'gabriel', 'melchior', 'caspar', 'balthazar', 'lamb', 'cow', 'innkeeper', 'crib'],
    r: ['swaddling clothes', 'star of bethlehem', 'drummer boy', 'magi', 'halo', 'lantern', 'staff', 'crook', 'trough', 'barn', 'palm tree', 'well', 'moss'],
    e: ['caganer', 'santon', 'provençal figurine', 'bambinello', 'presépio', 'herod', 'roman soldier', 'baker', 'miller', 'washerwoman', 'flute player', 'dog'],
    t: ['tiò', 'peasant fisherman', 'provence lavander girl', 'neapolitan pulcinella', 'pizza maker figurine', 'angel gloria', 'sleeping shepherd benino', 'water carrier', 'goose herder'],
  },
  'christmas-market': {
    c: ['vienna', 'berlin', 'munich', 'prague', 'london', 'paris', 'strasbourg', 'cologne', 'nuremberg', 'budapest', 'zurich', 'edinburgh', 'manchester'],
    s: ['salzburg', 'dresden', 'frankfurt', 'hamburg', 'stuttgart', 'brussels', 'bruges', 'copenhagen', 'stockholm', 'krakow', 'wroclaw', 'tallinn', 'colmar', 'basel', 'innsbruck', 'amsterdam'],
    r: ['rotterdam', 'nurnberg', 'erfurt', 'rothenburg', 'bremen', 'leipzig', 'lubeck', 'heidelberg', 'baden baden', 'esslingen', 'metz', 'reims', 'lille', 'annecy', 'zagreb', 'ljubljana', 'gdansk', 'riga', 'vilnius', 'bratislava'],
    e: ['ravenna gorge', 'goslar', 'quedlinburg', 'wernigerode', 'monschau', 'trier', 'aalen', 'seefeld', 'bolzano', 'merano', 'bressanone', 'trento', 'sibiu', 'brasov', 'olsztyn', 'katowice', 'cesky krumlov'],
    t: ['valkenburg', 'fluweelengrot', 'annaberg buchholz', 'seiffen', 'brixen', 'vipiteno', 'brunico', 'kaysersberg', 'ribeauville', 'eguisheim', 'turckheim', 'kaysersberg', 'schluchsee', 'bernau', 'altenberg'],
  },
  'christmas-island-town': {
    c: ['christmas island', 'north pole', 'santa claus', 'bethlehem', 'rudolph', 'snowflake', 'mistletoe', 'noel', 'st nicholas'],
    s: ['santa fe', 'santa monica', 'santa barbara', 'santa cruz', 'holly', 'evergreen', 'garland', 'frost', 'jolly', 'yuletide', 'elf', 'winter'],
    r: ['santa claus indiana', 'north pole alaska', 'bethlehem pennsylvania', 'noel missouri', 'christmaston', 'dasher', 'comet', 'santa claus georgia', 'tinsel', 'christmas florida', 'christmas michigan', 'frankincense'],
    e: ['rudolph wisconsin', 'garland texas', 'star idaho', 'joy illinois', 'peace dale', 'merryville', 'winter haven', 'silver bell', 'pinecone', 'candy lane', 'kringle'],
    t: ['christmas lake', 'jingle town', 'st nick nova scotia', 'noel nova scotia', 'bethlehem wales', 'christmas creek', 'reindeer lake', 'santa ella', 'papa noel village', 'egg nog creek'],
  },
  'folklore-creature': {
    c: ['santa', 'elf', 'elves', 'grinch', 'krampus', 'snowman', 'frosty', 'reindeer', 'jack frost', 'rudolph', 'mrs claus'],
    s: ['yule cat', 'yule lads', 'gryla', 'befana', 'la befana', 'ded moroz', 'snegurochka', 'tomte', 'nisse', 'julenisse', 'knecht ruprecht', 'belsnickel', 'perchta', 'frau perchta'],
    r: ['mari lwyd', 'yule goat', 'julbocken', 'leppalurdi', 'halvdan', 'tio de nadal', 'caga tio', 'olentzero', 'kallikantzaroi', 'pere fouettard', 'zwarte piet', 'schmutzli', 'hans trapp', 'christkind', 'wichtel'],
    e: ['puck', 'boggart', 'kobold', 'domovoy', 'frost giant', 'ice queen', 'snow queen', 'julebukk', 'stalu', 'gullinkambi', 'fenrir', 'hel', 'draugr', 'troll', 'fossegrim'],
    t: ['jolasveinar', 'stekkjarstaur', 'giljagaur', 'stufur', 'thvorusleikir', 'pottasleikir', 'askasleikir', 'hurdaskellir', 'skyrgamur', 'bjugnakraekir', 'gluggagaegir', 'gattathefur', 'ketkrokur', 'kertasnikir', 'schnabelperchten'],
  },
  'christmas-cookie': {
    c: ['sugar cookie', 'gingerbread', 'gingerbread man', 'snickerdoodle', 'chocolate chip', 'shortbread', 'peanut butter blossom', 'oatmeal cookie', 'macaron'],
    s: ['linzer', 'linzer cookie', 'thumbprint', 'mexican wedding cookie', 'russian tea cake', 'crinkle cookie', 'molasses cookie', 'spritz', 'biscotti', 'meringue', 'peppermint cookie', 'snowball cookie', 'gingersnap'],
    r: ['lebkuchen', 'pfeffernusse', 'pizzelle', 'speculoos', 'speculaas', 'vanillekipferl', 'springerle', 'zimtstern', 'anise cookie', 'koulourakia', 'melomakarona', 'kourabiedes', 'alfajores', 'stroopwafel', 'stained glass cookie'],
    e: ['basler leckerli', 'berliner kranz', 'krumkake', 'sandbakkels', 'fattigmann', 'pepparkakor', 'brunkager', 'finska pinnar', 'serinakaker', 'bethmannchen', 'heidesand', 'husarenkrapfen', 'kokosmakronen', 'nuernberger'],
    t: ['brunsli', 'mailanderli', 'chraebeli', 'zimetsternli', 'spitzbuben', 'printen', 'aachener printen', 'magenbrot', 'tirggel', 'saffron biscotti', 'rosetten', 'kardemummakakor', 'himmelstorte'],
  },
  'christmas-eve-tradition': {
    c: ['open presents', 'leave cookies', 'cookies and milk', 'midnight mass', 'church', 'movie', 'watch movies', 'pajamas', 'matching pajamas', 'dinner', 'feast', 'caroling', 'read story', 'track santa'],
    s: ['kfc', 'seven fishes', 'feast of the seven fishes', 'wigilia', 'yule log', 'advent calendar', 'hide pickle', 'christmas pickle', 'sauna', 'roller skating', 'bonfire', 'candlelight', 'stocking', 'hang stocking'],
    r: ['hide broom', 'hiding brooms', 'carp in bathtub', 'shoe throwing', 'throwing shoe', 'oplatek', 'opłatek', 'straw under tablecloth', 'almond in porridge', 'risalamande', 'julbord', 'donald duck', 'kalle anka', 'nochebuena', 'giant lanterns'],
    e: ['caga tio', 'log pooping', 'apple cutting', 'float walnut shells', 'walnut boat', 'melt lead', 'bleigiessen', 'twelve dishes', 'empty chair', 'spider web tree', 'giant radish', 'night of radishes'],
    t: ['noche de rabanos', 'la quema del diablo', 'misa de gallo', 'stollen cut', 'kalle anka och hans vanner', 'brentford nuffin', 'lutzelfrau', 'rauhnacht', 'mari lwyd door', 'gävle goat', 'sinterklaas poem'],
  },
  'gift-wrapping': {
    c: ['wrapping paper', 'paper', 'tape', 'scotch tape', 'scissors', 'ribbon', 'bow', 'box', 'gift bag', 'tissue paper', 'tag', 'gift tag', 'name tag'],
    s: ['twine', 'string', 'marker', 'pen', 'label', 'sticker', 'cellotape', 'double sided tape', 'bubble wrap', 'cardboard', 'shoe box', 'card', 'glitter', 'stamp'],
    r: ['furoshiki', 'fabric', 'cloth', 'kraft paper', 'brown paper', 'butcher paper', 'washi tape', 'wax seal', 'sealing wax', 'pine sprig', 'holly sprig', 'cinnamon stick', 'dried orange', 'jute', 'raffia', 'yarn'],
    e: ['newspaper', 'comic strips', 'sheet music', 'vintage map', 'velvet ribbon', 'silk scarf', 'organza', 'crepe paper', 'crinkle paper', 'wood wool', 'excelsior', 'embossing stamp', 'pom pom trim'],
    t: ['chiyogami', 'mizuhiki cord', 'linen ribbon', 'tartan offcut', 'hessian sack', 'paper lace doily', 'dried eucalyptus sprig', 'beeswax wrap', 'gold leaf ribbon', 'hand printed potato stamp'],
  },
  'scrooge-actor': {
    c: ['michael caine', 'jim carrey', 'bill murray', 'alastair sim', 'patrick stewart', 'george c scott', 'albert finney', 'henry winkler', 'scrooge mcduck'],
    s: ['reginald owen', 'guy pearce', 'christopher plummer', 'will ferrell', 'ryan reynolds', 'kelsey grammer', 'tim curry', 'kermit', 'mickey mouse', 'alan young', 'seymour hicks'],
    r: ['johnny depp', 'ross kemp', 'simon callow', 'christopher eccleston', 'anthony newley', 'basil rathbone', 'fredric march', 'dudley moore', 'henry irving', 'ralph richardson', 'martin freeman'],
    e: ['richard e grant', 'jonathan pryce', 'vincent price', 'derek jacobi', 'ian mckellen', 'alan rickman', 'mark gatiss', 'jack palance', 'beau bridges', 'ricardo montalban', 'edward fox'],
    t: ['sir john gilbert', 'rupert davis', 'tom courtenay', 'hugh johnson', 'bransby williams', 'melvyn douglas', 'richard harris', 'alvin and the chipmunks', 'frankie howerd', 'arthur lowe'],
  },
  'classic-toy': {
    c: ['lego', 'barbie', 'bike', 'bicycle', 'doll', 'train set', 'teddy bear', 'action figure', 'rubiks cube', 'furby', 'tickle me elmo', 'game boy', 'playstation', 'xbox', 'nintendo'],
    s: ['cabbage patch', 'cabbage patch kids', 'beanie babies', 'tamagotchi', 'easy bake oven', 'etch a sketch', 'slinky', 'hot wheels', 'monopoly', 'atari', 'sega', 'nintendo 64', 'wii', 'power rangers', 'transformers', 'my little pony'],
    r: ['teddy ruxpin', 'simon', 'lite brite', 'mr potato head', 'rock em sock em', 'speak and spell', 'view master', 'spirograph', 'lincoln logs', 'erector set', 'tinkertoy', 'mousetrap', 'hunger hippos', 'tamagochi', 'hatchimals', 'polly pocket'],
    e: ['chatty cathy', 'betsy wetsy', 'gi joe', 'strech armstrong', 'stretch armstrong', 'major matt mason', 'evel knievel', 'micronauts', 'pound puppies', 'glo worm', 'care bears', 'koosh ball', 'pog', 'pogs', 'bop it', 'furreal'],
    t: ['creepy crawlers', 'snoopy sno cone', 'thingmaker', 'vertibird', 'merlin handheld', 'colecovision', 'intellivision', 'doodle bear', 'sky dancers', 'monchhichi', 'raggity ann', 'sock monkey', 'meccano', 'hornby dublo'],
  },
  'christmas-scent': {
    c: ['pine', 'cinnamon', 'peppermint', 'vanilla', 'gingerbread', 'fir', 'spruce', 'cedar', 'apple', 'orange', 'woodsmoke', 'fireplace', 'hot chocolate', 'cookies'],
    s: ['clove', 'nutmeg', 'cranberry', 'balsam', 'eucalyptus', 'frankincense', 'myrrh', 'mulled wine', 'chestnut', 'roasting chestnuts', 'snow', 'frost', 'sugar cookie', 'candy cane', 'apple cider'],
    r: ['ginger', 'anise', 'star anise', 'cardamom', 'bayberry', 'birch', 'smoked oak', 'brandy butter', 'marzipan', 'mincemeat', 'poinsettia', 'holly', 'beeswax', 'amber', 'sandalwood'],
    e: ['fraser fir', 'nordmann fir', 'douglas fir', 'juniper berry', 'pomander', 'orange peel', 'roasted chestnut', 'vetiver', 'benzoin', 'tonka bean', 'pine resin', 'sap', 'moss', 'crisp linen'],
    t: ['labdanum', 'balsam tolu', 'spruce needle', 'wintergreen', 'hinoki', 'elemi', 'copal', 'oud', 'smoked birch tar', 'bitter orange', 'roasted barley', 'pine tar soap', 'gluhwein steam'],
  },
  'reindeer-name': {
    c: ['rudolph', 'dasher', 'dancer', 'prancer', 'vixen', 'comet', 'cupid', 'donner', 'blitzen'],
    s: ['donder', 'blixen', 'olive', 'clarice', 'fireball', 'robbie', 'sven'],
    r: ['blossom', 'flossie', 'dasher jr', 'mitzi', 'holly', 'cheeks', 'jingle', 'merry', 'snowball', 'tinsel', 'bambi', 'bernard'],
    e: ['dancer 2', 'donner sr', 'thunder', 'lightning', 'donder and blitzen', 'hollyhock', 'cupidette', 'frosty', 'kringle', 'niko', 'julius'],
    t: ['prance', 'annabelle', 'clyde', 'cheddar', 'bouncer', 'boomer', 'rodeo', 'flicker', 'twinkle', 'sparky', 'nixon'],
  },
  'christmas-book': {
    c: ['a christmas carol', 'christmas carol', 'how the grinch stole christmas', 'the grinch', 'the polar express', 'polar express', 'twas the night before christmas', 'the night before christmas', 'rudolph', 'the nutcracker'],
    s: ['the gift of the magi', 'little women', 'a childs christmas in wales', 'the snowman', 'the christmasaurus', 'father christmas', 'letters from father christmas', 'the lion the witch and the wardrobe', 'skipping christmas', 'the best christmas pageant ever'],
    r: ['the christmas pig', 'a boy called christmas', 'hogfather', 'the stupidest angel', 'a redbird christmas', 'the deal of a lifetime', 'the snow child', 'dash and lilys book of dares', 'let it snow', 'miracle on 34th street', 'the tailor of gloucester'],
    e: ['the box of delights', 'the dark is rising', 'the children of green knowe', 'the chimes', 'the cricket on the hearth', 'the battle of life', 'the haunted man', 'mrs perks', 'the fir tree', 'the little match girl', 'pigeon post'],
    t: ['the adventures of santa claus', 'the life and adventures of santa claus', 'the christmas angel', 'mr willowbys christmas tree', 'the year without a santa claus book', 'king of the north', 'the christmas tree ship', 'the ox and the ass', 'the bird christmas carol'],
  },
  'modern-xmas-song': {
    c: ['mistletoe', 'underneath the tree', 'santa tell me', 'snowman', 'you make it feel like christmas', 'christmas tree farm', 'cozy little christmas', 'my only wish', 'its beginning to look a lot like christmas'],
    s: ['cold december night', 'make it to christmas', 'santa cant you hear me', 'christmas lights', 'like its christmas', 'glow', 'one more sleep', 'bring me love', 'white winter hymnal', 'my kind of present', 'candy cane lane'],
    r: ['river', 'fairytale', 'christmas wrapping', 'dont shoot me santa', 'i wish it was christmas today', 'santa baby', 'holiday', 'wrapped in red', '8 days of christmas', 'christmas makes me cry', 'text me merry christmas', 'just aint christmas'],
    e: ['christmas in hollis', 'lonely this christmas', 'little saint nick', 'a winter wonderland', 'santa claus is back', 'the season', 'december song', 'the man with the bag', 'merry christmas everyone', 'winter song', 'this gift'],
    t: ['every snowflake is different', 'big fat bass', 'christmas unicorn', 'yule shoot your eye out', 'santa is a vampire', 'holiday road', 'mr grinch', 'carol of the hells', 'sleigh ride', 'winter breeze'],
  },
  'cracker-item': {
    c: ['paper crown', 'crown', 'paper hat', 'hat', 'joke', 'bad joke', 'riddle', 'toy', 'plastic toy', 'snap'],
    s: ['whistle', 'keychain', 'mini puzzle', 'dice', 'eraser', 'rubber', 'pencil', 'pen', 'magnifying glass', 'measuring tape', 'nail clippers', 'tweezers', 'bottle opener', 'comb', 'mirror', 'balloon', 'spinning top'],
    r: ['fortune fish', 'miracle fish', 'jumping frog', 'mini screwdriver', 'shoe horn', 'bookmark', 'paperclip', 'marbles', 'mini cards', 'playing cards', 'ring', 'bracelet', 'magic trick', 'morse code', 'compass', 'tape measure', 'whistle tube'],
    e: ['thimble', 'sewing kit', 'whisk', 'honey dipper', 'grater', 'lemon squeezer', 'nutmeg grater', 'bag clip', 'golf tee', 'dice cup', 'pick up sticks', 'tangram', 'origami frog', 'key ring torch', 'bottle stopper'],
    t: ['charades prompt', 'tongue twister', 'trivia card', 'mini sundial', 'wooden yo-yo', 'butter knife', 'tea infuser', 'luggage tag', 'phone stand', 'cable tie', 'shoelace charm', 'marmalade spoon'],
  },
  'tree-topper': {
    c: ['star', 'angel', 'fairy', 'bow', 'ribbon', 'santa', 'snowflake'],
    s: ['finial', 'spire', 'snowman', 'elf', 'cross', 'heart', 'crown', 'dove', 'hat', 'top hat', 'light up star', 'moravian star'],
    r: ['groot', 'yoda', 'baby yoda', 'grogu', 'darth vader', 'mario', 'pikachu', 'cat', 'dog', 'owl', 'reindeer', 'robin', 'nutcracker', 'gnome', 'pinecone', 'holly', 'poinsettia'],
    e: ['glass spire', 'mercury finial', 'bethlehem star', 'straw star', 'froebel star', 'origami crane', 'paper crown', 'moon', 'crescent moon', 'disco ball', 'sauron', 'eye of sauron', 'die hard vent', 'john mcclane'],
    t: ['thuringian glass peak', 'bohemian bead finial', 'sputnik star', 'scandinavian nisse', 'feather burst', 'dried citrus crown', 'brass astrolabe', 'antler crown', 'vintage kugel spire', 'wooden cuckoo bird'],
  },
  'christmas-bread': {
    c: ['gingerbread', 'stollen', 'panettone', 'fruitcake', 'cinnamon roll', 'brioche', 'challah', 'cornbread', 'dinner roll'],
    s: ['pandoro', 'kugelhopf', 'christstollen', 'yule log', 'babka', 'povitica', 'potica', 'saffron bun', 'lussekatter', 'pan de pascua', 'rosca de reyes', 'galette des rois'],
    r: ['julekake', 'vortbrod', 'limpa', 'paska', 'kulich', 'cozonac', 'kolach', 'vanocka', 'vanilj', 'tsoureki', 'christopsomo', 'barmbrack', 'soda bread', 'black bun', 'pumpernickel'],
    e: ['pain depices', 'birewecke', 'hutzelbrot', 'zelten', 'panforte', 'nadol', 'kucciddatu', 'makowiec', 'bejgli', 'kransekake', 'fougasse', 'fouace', 'pompe a huile', 'treize desserts'],
    t: ['pane di natale', 'certosino', 'pangiallo', 'panpepato', 'biberli', 'birnbrot', 'gugelhupf', 'joulutorttu', 'pullapitko', 'karjalanpiirakka', 'saffransbulle', 'stuten', 'weihnachtsstollen'],
  },
  'snowy-city': {
    c: ['moscow', 'oslo', 'stockholm', 'helsinki', 'reykjavik', 'ottawa', 'toronto', 'sapporo', 'beijing', 'tokyo', 'seoul', 'berlin', 'vienna', 'prague', 'warsaw'],
    s: ['tallinn', 'riga', 'vilnius', 'minsk', 'kyiv', 'astana', 'ulaanbaatar', 'bern', 'zurich', 'copenhagen', 'zagreb', 'sofia', 'bucharest', 'bratislava', 'budapest', 'ankara', 'almaty'],
    r: ['nuuk', 'torshavn', 'vaduz', 'andorra la vella', 'sarajevo', 'pristina', 'skopje', 'belgrade', 'chisinau', 'yerevan', 'tbilisi', 'baku', 'pyongyang', 'bishkek', 'dushanbe', 'tashkent'],
    e: ['kabul', 'tehran', 'damascus', 'amman', 'madrid', 'quito', 'bogota', 'la paz', 'lhasa', 'thimphu', 'kathmandu', 'bern', 'ljubljana', 'podgorica'],
    t: ['stepanakert', 'gorkha', 'ulaangom', 'sukhbaatar', 'longyearbyen', 'murmansk', 'yakutsk', 'norilsk', 'tasiilaq', 'ilulissat'],
  },
  'christmas-cheese': {
    c: ['brie', 'camembert', 'cheddar', 'stilton', 'gouda', 'edam', 'blue cheese', 'goat cheese', 'mozzarella', 'parmesan', 'feta', 'cream cheese', 'swiss', 'manchego'],
    s: ['wensleydale', 'roquefort', 'gorgonzola', 'gruyere', 'comte', 'emmental', 'havarti', 'jarlsberg', 'monterey jack', 'provolone', 'colby', 'red leicester', 'double gloucester', 'halloumi', 'ricotta'],
    r: ['shropshire blue', 'stichelton', 'stinking bishop', 'vacherin mont dor', 'epoisses', 'morbier', 'raclette', 'taleggio', 'fontina', 'pecorino', 'idiazabal', 'mahon', 'ossau iraty', 'beaufort', 'cabrales', 'smoked applewood'],
    e: ['chaource', 'brillat savarin', 'saint andre', 'fourme dambert', 'bleu dauvergne', 'langres', 'livarot', 'pont leveque', 'maroilles', 'tete de moine', 'appenzeller', 'sbrinz', 'bitto', 'castelmagno'],
    t: ['barncliffe brie', 'barkham blue', 'colston bassett', 'cropwell bishop', 'keens cheddar', 'montgomery cheddar', 'cashel blue', 'gubbeen', 'durrus', 'coolea', 'corleggy', 'st agur', 'crottin de chavignol'],
  },
  'nutcracker-character': {
    c: ['nutcracker', 'clara', 'marie', 'sugar plum fairy', 'mouse king', 'rat king', 'drosselmeyer', 'prince', 'snow queen', 'snowflake'],
    s: ['fritz', 'mother ginger', 'cavalier', 'dewdrop', 'spanish dance', 'arabian dance', 'chinese dance', 'russian dance', 'trepak', 'mirliton', 'reed flute', 'waltz of the flowers', 'soldier', 'doll'],
    r: ['harlequin', 'columbine', 'vivandiere', 'polichinelles', 'bonbons', 'marzipan', 'tea', 'coffee', 'chocolate', 'candy cane', 'stahlbaum', 'louise', 'maid', 'butler'],
    e: ['pantaloon', 'angel', 'gingerbread soldier', 'buffoon', 'snow king', 'queen of the snowflakes', 'pierre', 'henrietta', 'dr stahlbaum', 'frau stahlbaum'],
    t: ['masha', 'prince kokeluch', 'mouse queen', 'lady mouse', 'toy maker', 'nephew', 'mechanical doll', 'clockwork owl', 'grandfather clock', 'golden carriage'],
  },
  'christmas-colors': {
    c: ['gold', 'silver', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'black', 'brown', 'orange', 'yellow'],
    s: ['burgundy', 'crimson', 'emerald', 'navy', 'ice blue', 'rose gold', 'copper', 'bronze', 'champagne', 'ivory', 'cream', 'maroon', 'ruby', 'plaid', 'tartan', 'teal', 'turquoise'],
    r: ['cranberry', 'forest green', 'hunter green', 'pine green', 'sage', 'mint', 'frost', 'pearl', 'opal', 'garnet', 'sapphire', 'amethyst', 'amber', 'brass', 'pewter', 'platinum', 'scarlet', 'carmine'],
    e: ['vermilion', 'merlot', 'oxblood', 'chartreuse', 'spruce', 'malachite', 'jade', 'lapis lazuli', 'midnight blue', 'cerulean', 'slate', 'charcoal', 'alabaster', 'gilded', 'burnished gold', 'verdigris'],
    t: ['cochineal', 'prussian blue', 'viridian', 'phthalo green', 'quinacridone', 'ochre', 'umber', 'sienna', 'mother of pearl', 'tourmaline', 'tanzanite', 'peridot', 'carnelian', 'pyrite'],
  },
  'polar-explorer': {
    c: ['toy', 'workbench', 'hammer', 'saw', 'gift', 'present', 'sleigh', 'naughty list', 'nice list', 'list', 'elf', 'blueprint', 'wrapping paper', 'ribbon'],
    s: ['paint', 'paintbrush', 'screwdriver', 'wrench', 'nail', 'glue', 'sewing machine', 'conveyor belt', 'mailbag', 'letter', 'globe', 'radar', 'bell', 'tool', 'lathe', 'chisel'],
    r: ['solder', 'soldering iron', 'stencil', 'cookie jar', 'cocoa machine', 'reindeer feed', 'harness', 'bridle', 'compass', 'barometer', 'chalkboard', 'ledger', 'magnifying glass', 'scale', 'clamps'],
    e: ['wood plane', 'rasp', 'vise', 'caliper', 'scribe', 'awls', 'bellows', 'anvil', 'enamel kiln', 'wax pot', 'stamp press', 'sortation chute', 'radar dish', 'sextant'],
    t: ['pneumatic tube', 'marquetry saw', 'gilding cushion', 'burnisher', 'froe', 'drawknife', 'spokeshave', 'plumb bob', 'astrolabe', 'star chart', 'chronometer', 'tinsel loom'],
  },
  'winter-sport': {
    c: ['sledding', 'snowball fight', 'snowman', 'build a snowman', 'ice skating', 'skiing', 'snowboarding', 'snow angel', 'walk', 'hike', 'football', 'soccer'],
    s: ['tobogganing', 'tubing', 'cross country skiing', 'snowshoeing', 'hockey', 'ice hockey', 'curling', 'polar bear plunge', 'swimming', 'fort building', 'igloo', 'snow fort', 'caroling', 'photography'],
    r: ['skijoring', 'ice fishing', 'broomball', 'yukigassen', 'dog sledding', 'mushing', 'winter cycling', 'fat biking', 'geocaching', 'bird watching', 'sled racing', 'bobsled', 'luge', 'snow sculpting'],
    e: ['bandy', 'ringette', 'crashed ice', 'kicksledding', 'sparkstotting', 'snow golf', 'winter swimming', 'snow kiting', 'biathlon', 'nordic combined', 'skeleton', 'ice yachting', 'iceboating'],
    t: ['eisstockschiessen', 'alpine touring', 'telemark skiing', 'winter orienteering', 'snow polo', 'ice climbing', 'finnish kicksled', 'caber toss snow', 'skibobbing', 'monoskiing', 'snow volleyball'],
  },
  'xmas-special': {
    c: ['friends', 'the office', 'doctor who', 'simpsons', 'the simpsons', 'south park', 'family guy', 'seinfeld', 'mr bean', 'charlie brown', 'peanuts', 'spongebob', 'brooklyn nine nine', 'community'],
    s: ['gavin and stacey', 'sherlock', 'downton abbey', 'the crown', 'only fools and horses', 'black mirror', 'ted lasso', 'modern family', 'parks and rec', 'how i met your mother', 'frasier', 'futurama', 'rick and morty', 'bobs burgers', 'bluey'],
    r: ['vicar of dibley', 'the royale family', 'royale family', 'morecambe and wise', 'blackadder', 'father ted', 'peep show', 'the thick of it', 'taskmaster', 'call the midwife', 'mrs browns boys', 'outnumbered', 'its always sunny', '30 rock', 'new girl', 'psych', 'supernatural'],
    e: ['bottom', 'still game', 'porridge', 'steptoe and son', 'fawlty towers', 'open all hours', 'last of the summer wine', 'hi de hi', 'are you being served', 'mork and mindy', 'hey arnold', 'rugrats', 'gravity falls', 'adventure time'],
    t: ['inside no 9', 'league of gentlemen', 'garth marenghis darkplace', 'father brown', 'the twilight zone', 'the x files', 'northern exposure', 'twin peaks', 'babylon 5', 'farscape', 'red dwarf', 'blake 7', 'midsomer murders'],
  },
  'festive-fruit': {
    c: ['orange', 'clementine', 'tangerine', 'satsuma', 'cranberry', 'apple', 'pear', 'chestnut', 'walnut', 'almond', 'pecan', 'hazelnut', 'raisin', 'date', 'fig'],
    s: ['pomegranate', 'plum', 'prune', 'cherry', 'pineapple', 'brazil nut', 'pistachio', 'macadamia', 'cashew', 'peanut', 'grapefruit', 'lemon', 'lime', 'dried apricot', 'currant', 'sultana'],
    r: ['quince', 'persimmon', 'sharon fruit', 'kumquat', 'blood orange', 'seville orange', 'bergamot', 'mandarin', 'pomelo', 'lingonberry', 'redcurrant', 'blackberry', 'elderberry', 'pine nut', 'cobnut', 'filbert'],
    e: ['medlar', 'loquat', 'jujube', 'starfruit', 'tamarind', 'citron', 'buddhas hand', 'yuzu', 'calamansi', 'sloe', 'rosehip', 'hawthorn berry', 'sea buckthorn', 'chinquapin', 'hickory nut', 'black walnut'],
    t: ['rowan berry', 'serviceberry', 'cloudberry', 'barberry', 'cornelian cherry', 'mulberry', 'quandong', 'ginkgo nut', 'candle nut', 'tigernut', 'acorn', 'beechnut', 'pinyon nut', 'sacha inchi'],
  },
  'gift-excuse': {
    c: ['socks', 'sock', 'underwear', 'pants', 'tie', 'scarf', 'gloves', 'hat', 'mug', 'candle', 'soap', 'shower gel', 'towel', 'book', 'pen', 'gift card', 'slippers', 'pajamas'],
    s: ['calendar', 'diary', 'planner', 'umbrella', 'handkerchief', 'belt', 'wallet', 'water bottle', 'lunchbox', 'tea towel', 'oven mitt', 'coaster', 'picture frame', 'keychain', 'deodorant', 'bath salts', 'lotion', 'notebook', 'puzzle'],
    r: ['shoe horn', 'lint roller', 'iron', 'ironing board', 'extension cord', 'batteries', 'aa batteries', 'usb cable', 'screen cleaner', 'notepad', 'sticky notes', 'desk lamp', 'bookmark', 'thermos', 'flask', 'tupperware', 'sponge', 'broom'],
    e: ['toilet brush', 'drain cleaner', 'shoe polish', 'clothes brush', 'coat hanger', 'laundry basket', 'dish cloth', 'peeler', 'can opener', 'colander', 'ice scraper', 'windshield washer', 'first aid kit', 'torch', 'flashlight'],
    t: ['shoe stretcher', 'trouser press', 'plunger', 'mothballs', 'lint trap brush', 'radiator key', 'grout pen', 'duct tape', 'wd40', 'caulk gun', 'measuring spoon', 'kettle descaler', 'earwax kit', 'nose hair trimmer'],
  },
  'christmas-herb': {
    c: ['pine', 'fir', 'spruce', 'douglas fir', 'fraser fir', 'blue spruce', 'nordmann fir', 'balsam fir', 'noble fir', 'cedar', 'evergreen'],
    s: ['norway spruce', 'scots pine', 'white pine', 'concolor fir', 'white fir', 'grand fir', 'korean fir', 'canaan fir', 'cypress', 'leyland cypress', 'arizona cypress', 'virginia pine', 'hemlock'],
    r: ['serbian spruce', 'englemann spruce', 'engelmann spruce', 'colorado spruce', 'white spruce', 'red cedar', 'eastern red cedar', 'juniper', 'deodar cedar', 'atlas cedar', 'norfolk pine', 'black hills spruce', 'turkish fir', 'silver fir'],
    e: ['subalpine fir', 'silver spruce', 'lodgepole pine', 'ponderosa pine', 'monterey pine', 'jack pine', 'pitch pine', 'stone pine', 'aleppo pine', 'maritime pine', 'sitka spruce', 'larch', 'tamarack'],
    t: ['veitch fir', 'momi fir', 'nikko fir', 'sakhalin fir', 'brewer spruce', 'picea omorika', 'abies procera', 'abies lasiocarpa', 'chamaecyparis', 'hinoki cypress', 'lawson cypress', 'cryptomeria', 'keteleeria'],
  },
  'christmas-meat': {
    c: ['turkey', 'ham', 'roast beef', 'beef', 'chicken', 'pork', 'lamb', 'goose', 'duck', 'salmon', 'prime rib', 'steak', 'nut roast'],
    s: ['roast pork', 'gammon', 'beef wellington', 'crown roast', 'rack of lamb', 'cornish hen', 'pheasant', 'venison', 'prawn', 'shrimp', 'lobster', 'bacalhau', 'cod', 'carp', 'tofurkey', 'mushroom wellington'],
    r: ['turducken', 'capon', 'guinea fowl', 'partridge', 'quail', 'rabbit', 'wild boar', 'porchetta', 'rib roast', 'brisket', 'leg of lamb', 'ribbe', 'pinnekjott', 'lutefisk', 'tamales', 'lechón'],
    e: ['roasted swan', 'peacock', 'boars head', 'suckling pig', 'eel', 'smoked eel', 'pike', 'zander', 'herring', 'ceviche', 'pierogi', 'borscht', 'coulibiac', 'tourtiere', 'rack of venison'],
    t: ['choucroute garnie', 'kiviak', 'hangikjot', 'juleskinka', 'svinekam', 'frikadeller', 'boudin blanc', 'galantine', 'ballotine', 'pithivier', 'millefeuille wellington', 'roulade of pheasant'],
  },
  'advent-window': {
    c: ['chocolate', 'candy', 'sweet', 'toy', 'lego', 'figure', 'sticker', 'candle', 'tea', 'coffee', 'biscuit', 'cookie', 'bible verse', 'picture', 'image'],
    s: ['truffle', 'caramel', 'fudge', 'makeup', 'lipstick', 'perfume', 'mini wine', 'gin', 'whisky', 'beer', 'cheese', 'jam', 'honey', 'soap', 'bath bomb', 'sock', 'socks', 'charm', 'bracelet', 'quote', 'joke'],
    r: ['pin', 'enamel pin', 'hot sauce', 'spice', 'olive oil', 'balsamic', 'seed packet', 'puzzle piece', 'dice', 'crystal', 'stone', 'tarot card', 'ornament', 'magnet', 'bookmark', 'eraser', 'lip gloss', 'nail polish', 'hair clip'],
    e: ['pork scratchings', 'jerky', 'salami', 'pickle', 'chutney', 'marmalade', 'mustard', 'cocoa nib', 'matcha', 'incense', 'wax melt', 'essential oil', 'beard oil', 'fish bait', 'golf tee', 'guitar pick', 'craft beer'],
    t: ['tiny screw', 'socket wrench bit', 'woodworking chisel', 'sourdough starter flake', 'tea brick chip', 'fountain ink vial', 'calligraphy nib', 'wax seal stamp', 'vintage stamp', 'pressed flower', 'origami sheet'],
  },
};

const GENERIC_FILLERS = new Set([
  'thing', 'things', 'stuff', 'something', 'anything', 'nothing', 'none', 'idk',
  'dont know', 'yes', 'no', 'maybe', 'test', 'abc', 'asdf', 'qwerty', 'zxcv',
  'lol', 'haha', 'christmas', 'xmas', 'holiday', 'holidays', 'winter', 'december',
  'food', 'drink', 'item', 'object', 'name', 'word', 'person', 'place', 'animal',
  'good', 'bad', 'nice', 'cool', 'fun', 'happy', 'merry', 'santa stuff', 'present stuff',
]);

const GLOBAL_COMMON_WORDS = new Set([
  'santa', 'santa claus', 'reindeer', 'rudolph', 'snow', 'snowman', 'snowflake',
  'christmas tree', 'tree', 'elf', 'elves', 'present', 'presents', 'gift', 'gifts',
  'candy cane', 'bell', 'star', 'red', 'green', 'white', 'gold', 'silver',
  'chocolate', 'cookie', 'cookies', 'turkey', 'ham', 'holly', 'mistletoe',
]);

const VALID_SHORT_ACRONYMS = new Set(['kfc', 'tv', 'cd', 'dvd', 'led', 'elf', 'ox', 'ham', 'pie', 'egg', 'nut', 'rum', 'gin', 'tea', 'fig', 'hat', 'bow', 'box', 'tag', 'pen', 'saw', 'oil', 'jam', 'cod', 'eel', 'hog', 'cow', 'dog', 'cat', 'owl', 'fox', 'fir', 'yew', 'ivy', 'mug', 'wax', 'tie', 'diy', 'aa', 'usb', 'pog']);

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^(the|a|an)\s+/, '')
    .trim();
}

function singularize(word: string): string {
  if (word.length <= 3) return word;
  if (word.endsWith('ies') && word.length > 4) return `${word.slice(0, -3)}y`;
  if (word.endsWith('ves') && word.length > 4) return `${word.slice(0, -3)}f`;
  if (word.endsWith('ses') || word.endsWith('ches') || word.endsWith('shes') || word.endsWith('xes')) {
    return word.slice(0, -2);
  }
  if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[b.length];
}

function matchesEntry(input: string, inputSing: string, entryRaw: string): boolean {
  const entry = normalizeText(entryRaw);
  if (!entry) return false;
  const entrySing = entry.split(' ').map(singularize).join(' ');

  if (input === entry || inputSing === entrySing) return true;
  if (input.length >= 4 && entry.length >= 4) {
    // Allow whole-word phrase containment
    const paddedInput = ` ${input} `;
    const paddedEntry = ` ${entry} `;
    if (paddedInput.includes(paddedEntry) || paddedEntry.includes(paddedInput)) {
      return true;
    }
    const maxDist = Math.max(input.length, entry.length) >= 8 ? 2 : 1;
    if (levenshtein(input, entry) <= maxDist || levenshtein(inputSing, entrySing) <= maxDist) {
      return true;
    }
  }
  return false;
}

function looksLikeGibberish(input: string): boolean {
  if (!input || input.length < 2) return true;
  if (GENERIC_FILLERS.has(input)) return true;
  if (/^\d+$/.test(input)) return true;
  if (/^(.)\1+$/.test(input) || /(.)\1{3,}/.test(input)) return true;
  if (/(asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwer|wert|erty|rtyu|tyui|yuio|uiop|zxcv|xcvb|cvbn|vbnm)/.test(input)) {
    return true;
  }

  const words = input.split(' ').filter(Boolean);
  if (words.length === 0) return true;

  let validWords = 0;
  for (const w of words) {
    if (VALID_SHORT_ACRONYMS.has(w)) {
      validWords += 1;
      continue;
    }
    if (w.length < 2) continue;
    const hasVowel = /[aeiouy]/.test(w);
    if (hasVowel && /[a-z]/.test(w)) {
      // Reject extreme consonant clusters like "bcdfgh"
      if (/[bcdfghjklmnpqrstvwxz]{5,}/.test(w)) continue;
      validWords += 1;
    }
  }

  return validWords === 0;
}

function buildResult(
  rarity: RarityKey,
  popularityNote: string,
  reason: string,
  commonExample: string,
  trillionExample: string,
  timedOut = false
): ScoreResponse {
  const meta = RARITY_META[rarity];
  return {
    valid: rarity !== 'MISS',
    rarity,
    rarityLabel: meta.label,
    points: meta.points,
    altitudeGain: meta.altitude,
    popularityNote,
    reason,
    commonExample,
    trillionExample,
    sources: [],
    timedOut,
  };
}

function formatExample(raw?: string): string {
  if (!raw) return '';
  return raw
    .split(' ')
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

export function createTimeoutResult(): ScoreResponse {
  return buildResult(
    'MISS',
    'Time ran out before takeoff.',
    'The 20-second sleigh bell rang before you locked in an answer.',
    '',
    '',
    true
  );
}

export function scoreAnswerLocally(question: QuestionItem, rawAnswer: string): ScoreResponse {
  const cleaned = normalizeText(rawAnswer);
  const bank = QUESTION_BANKS[question.id];
  const commonExample = formatExample(bank?.c[0]);
  const trillionExample = formatExample(bank?.t[0]);

  if (!cleaned) {
    return buildResult(
      'MISS',
      'No answer entered.',
      'You have to give an answer to get Santa off the ground.',
      commonExample,
      trillionExample
    );
  }

  if (looksLikeGibberish(cleaned)) {
    return buildResult(
      'MISS',
      'Not a valid Christmas answer.',
      `"${rawAnswer.trim()}" looks too vague or garbled to count — try a specific real answer next round.`,
      commonExample,
      trillionExample
    );
  }

  const inputSing = cleaned.split(' ').map(singularize).join(' ');

  if (bank) {
    const tiers: Array<{ key: RarityKey; list: string[]; note: string; reason: string }> = [
      {
        key: 'ONE_IN_A_TRILLION',
        list: bank.t,
        note: 'Ultra-niche holiday gem.',
        reason: `Unbelievable pull! "${rawAnswer.trim()}" is a true One in a Trillion deep cut that practically nobody thinks of in 20 seconds.`,
      },
      {
        key: 'EPIC',
        list: bank.e,
        note: 'Deep-cut festive knowledge.',
        reason: `Brilliant pick — "${rawAnswer.trim()}" is genuinely rare and launches Santa straight past the clouds.`,
      },
      {
        key: 'RARE',
        list: bank.r,
        note: 'Well off the beaten path.',
        reason: `Nice lateral thinking! "${rawAnswer.trim()}" beats the obvious guesses and earns a solid Rare climb.`,
      },
      {
        key: 'SLIGHTLY_COMMON',
        list: bank.s,
        note: 'Familiar seasonal favorite.',
        reason: `Valid pick, though plenty of holiday fans know "${rawAnswer.trim()}" as a go-to runner-up answer.`,
      },
      {
        key: 'VERY_COMMON',
        list: bank.c,
        note: 'Top-of-mind crowd favorite.',
        reason: `Correct, but "${rawAnswer.trim()}" is one of the very first answers everyone shouts — barely clears the chimney tops!`,
      },
    ];

    // Prefer the longest/most specific matching entry across tiers
    let bestMatch: { tier: (typeof tiers)[number]; length: number } | null = null;
    for (const tier of tiers) {
      for (const candidate of tier.list) {
        if (matchesEntry(cleaned, inputSing, candidate)) {
          if (!bestMatch || candidate.length > bestMatch.length) {
            bestMatch = { tier, length: candidate.length };
          }
        }
      }
    }

    if (bestMatch) {
      return buildResult(
        bestMatch.tier.key,
        bestMatch.tier.note,
        bestMatch.tier.reason,
        commonExample,
        bestMatch.tier.key === 'ONE_IN_A_TRILLION'
          ? formatExample(bank.t[1] || bank.t[0])
          : trillionExample
      );
    }
  }

  // Fallback for valid creative answers not in the curated list
  if (GLOBAL_COMMON_WORDS.has(cleaned) || GLOBAL_COMMON_WORDS.has(inputSing)) {
    return buildResult(
      'VERY_COMMON',
      'Classic crowd-pleaser pick.',
      `"${rawAnswer.trim()}" is a household Christmas staple — valid, but way too common for big altitude.`,
      commonExample,
      trillionExample
    );
  }

  const wordCount = cleaned.split(' ').filter(Boolean).length;
  if (wordCount >= 3 || (wordCount >= 2 && cleaned.length >= 16)) {
    return buildResult(
      'ONE_IN_A_TRILLION',
      'Ultra-specific original cut.',
      `Whoa — "${rawAnswer.trim()}" is wonderfully specific and far off every obvious holiday list!`,
      commonExample,
      trillionExample
    );
  }

  if (wordCount >= 2 || cleaned.length >= 9) {
    return buildResult(
      'EPIC',
      'Unusual niche pick.',
      `"${rawAnswer.trim()}" avoids all the usual clichés and climbs deep into the northern lights!`,
      commonExample,
      trillionExample
    );
  }

  return buildResult(
    'RARE',
    'Uncommon creative choice.',
    `Solid off-beat guess — "${rawAnswer.trim()}" steered clear of the most popular answers.`,
    commonExample,
    trillionExample
  );
}
