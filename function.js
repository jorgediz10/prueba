//knockback code (for the battle) and CSS are AI

let images = {}

let inventoryItems= []

function loadImages(){
    //player states
    images.playerIBack= new Image() //idle looking back
    images.playerIBack.src = "images/player/playerBack0.png"
    images.playerIForwards= new Image()//idle looking forwards
    images.playerIForwards.src = "images/player/playerForwards0.png"
    images.playerLeft0= new Image()//looking left 0 (idle)
    images.playerLeft0.src="images/player/playerLeft0.png"
    images.playerLeft1= new Image()//looking left 1 (walking)
    images.playerLeft1.src="images/player/playerLeft1.png"
    images.playerRight0= new Image()//looking right 0 (idle)
    images.playerRight0.src="images/player/playerRight0.png"
    images.playerRight1= new Image()//looking right 1 (walking)
    images.playerRight1.src="images/player/playerRight1.png"
    images.playerWBack1 = new Image()//looking back walking 1 (left leg)
    images.playerWBack1.src="images/player/playerWBack1.png"
    images.playerWBack2 = new Image()//looking back walking 2 (right leg)
    images.playerWBack2.src="images/player/playerWBack2.png"
    images.playerWForwards1 = new Image()//looking forwards walking 1 (left leg)
    images.playerWForwards1.src="images/player/playerWForwards1.png"
    images.playerWForwards2 = new Image()//looking forwards walking 1 (right leg)
    images.playerWForwards2.src="images/player/playerWForwards2.png"

    //backgrounds
    images.insideShop=new Image()//inside shop
    images.insideShop.src="images/backgrounds/insideShop.png"
    images.streetBackground0=new Image()//street 0
    images.streetBackground0.src="images/backgrounds/streetBackground0.png"
    images.streetBackground1=new Image()//street 1
    images.streetBackground1.src="images/backgrounds/streetBackground1.png"
    images.inventoryBackground=new Image()//inventory
    images.inventoryBackground.src="images/backgrounds/inventoryBackround.png"
    images.arena=new Image()//arena
    images.arena.src="images/backgrounds/arena.png"
    images.gameOver=new Image()//game over
    images.gameOver.src="images/backgrounds/gameOver.png"


    //arrows
    images.arrowLeft=new Image()//arrow left
    images.arrowLeft.src="images/NCinteractables/arrows/Arrow0.png"
    images.arrowRight=new Image()//arrow right
    images.arrowRight.src="images/NCinteractables/arrows/Arrow1.png"
    images.arrowUp=new Image()//arrow up
    images.arrowUp.src="images/NCinteractables/arrows/Arrow2.png"
    images.arrowDown=new Image()//arrow down
    images.arrowDown.src="images/NCinteractables/arrows/Arrow3.png"

    //buildings
    images.shop=new Image()//shop
    images.shop.src="images/NCinteractables/shop.png"

    //NPCs
    images.goblin=new Image()      //goblin
    images.goblin.src="images/NPCs/goblin.png"
    images.skeleton=new Image()    //skelly
    images.skeleton.src="images/NPCs/skeleton.png"
    images.troll=new Image()    //boss troll
    images.troll.src="images/NPCs/troll.png"
    images.villager=new Image()    //villager
    images.villager.src="images/NPCs/villager.png"

    //other
    images.selectedItem=new Image()//shop
    images.selectedItem.src="images/NCinteractables/selectedInventorySlot.png"
    images.bow=new Image()//bow
    images.bow.src="images/bow.png"
    images.healingPotion=new Image()//healing Potion
    images.healingPotion.src="images/healingPotion.png"
    images.hpUp=new Image()//hpUp
    images.hpUp.src="images/hpUp.png"
    images.bowArrow=new Image()//bowArrow
    images.bowArrow.src="images/NCinteractables/bowArrow.png"
    images.key=new Image()//key
    images.key.src="images/NCinteractables/key.png"

    initialize()
}

function initialize(){
    screen=0
    questCompleted=false
    player = createImage(images.playerIForwards.src, 350, 350, 30,50,25,100,100, 25,true,3,"entity",0,0,5)
    goblin= createImage(images.goblin.src, 500,500,40,50,30,50,50,1,false,1,"entity","",50)
    goblin1= createImage(images.goblin.src, 500,500,40,50,30,50,50,1,false,0,"entity","",50)
    goblin2= createImage(images.goblin.src, 500,500,40,50,30,50,50,1,false,0,"entity","",50)
    background= createImage(images.streetBackground0.src, 0,0,750,800,0,0,0,0,true,0,"backdrop")
    arrow=createImage(images.arrowRight.src, 675,350,75,75,0,0,0,0,false,0,"arrow","right")
    shop = createImage(images.shop.src, 250,300,300,200,0,0,0,0,false,0,"arrow")
    shopBackground = createImage(images.insideShop.src, 25, 150, 750, 500, 0, 150, 0, 0, false,"building")
    inventory = createImage(images.inventoryBackground.src, 0,0,750,800,0,0,0,0,false,"backdrop")
    inventorySlot=createImage(images.selectedItem.src, 25,145,175,200,0,0,0,0,false,0,"misc","right")
    bow=createImage(images.bow.src, 25,145,175,200,0,0,0,0,false,0,"misc","right")
    healingPotion=createImage(images.healingPotion.src, 170,155,150,150,0,0,0,0,false,0,"misc","right")
    hpUp=createImage(images.hpUp.src, 301,155,150,150,0,0,0,0,false,0,"misc","right")
    key=createImage(images.key.src,0,0,50,50,0,0,0,0,false,0,"misc","right")
    bowArrow=createImage(images.bowArrow.src,0,0,0,0,0,0,0,0,false,0,"misc")
    skeleton= createImage(images.skeleton.src, 375,400,100,100,50,100,100,25,false,0,"entity","",50)
    skeleton1= createImage(images.skeleton.src, 375,400,100,100,50,100,100,25,false,0,"entity","",50)
    villager= createImage(images.villager.src, 350,100,75,75,0,0,0,0,true,0,"entity","",50)
    troll=createImage(images.troll.src, 375,400,150,150,100,300,300,100,false,0,"entity","",2000)
    loop()
}

let tempScreenHold
let inventoryOpen=false
let itemSelecting = 0
let arrowDirection=""
let playerWState = 1
let playerDirection="forward"
let arrowDrawn=false
document.addEventListener('keydown', function(event) {
    if(screen==="inventory"){
        switch(event.key){
            case"w":
                if(inventorySlot.imgTop>145){
                    inventorySlot.imgTop-=152
                    itemSelecting-=5
                }
                break

            case"s":
                if(inventorySlot.imgTop<300){
                    inventorySlot.imgTop+=152
                    itemSelecting+=5
                }
                break

            case"a":
                if(inventorySlot.imgLeft>25){
                    inventorySlot.imgLeft-=131
                    itemSelecting--
                }
                break

            case"d":
                if(inventorySlot.imgLeft<500){
                    inventorySlot.imgLeft+=131
                    itemSelecting++

                }
                break

            case"e":
                inventoryOpen=false
                inventory.shown=false
                inventorySlot.shown=false
                screen=tempScreenHold
                break

            case"q":
                if(inventoryItems[itemSelecting]==="healthPoints"){
                    player.healthPoints+=statNum
                }

                if(inventoryItems[itemSelecting]==="maxHealth"){
                    player.maxHealth+=statNum
                }
                inventoryItems.splice(itemSelecting,1)
                break
        }
    }else{
        switch(event.key){
            case "w":
                if(inventoryOpen===false){
                    player.imgTop-=player.speed
                    console.log(player.speed)
                    if(playerWState < 5){
                        player.src = images.playerWBack1.src
                    }else{
                        player.src = images.playerWBack2.src
                    }
                    playerDirection="forward"
                }
                break
            case "s":
                if(inventoryOpen===false){
                    player.imgTop+=player.speed
                    if(playerWState < 5){
                        player.src = images.playerWForwards1.src
                    }else{
                        player.src = images.playerWForwards2.src
                    }
                    playerDirection="backward"
                }
                break
            case "a":
                if(inventoryOpen===false){
                    player.imgLeft-=player.speed
                    if(playerWState < 5){
                        player.src = images.playerLeft0.src
                    }else{
                        player.src = images.playerLeft1.src
                    }
                    playerDirection="left"
                }
                break
            case "d":
                if(inventoryOpen===false){
                    player.imgLeft+=player.speed
                    if(playerWState < 5){
                        player.src = images.playerRight0.src
                    }else{
                        player.src = images.playerRight1.src
                    }
                    playerDirection="right"
                }
                break
            case "e":
                    inventoryOpen=true
                    inventory.shown=true
                    inventorySlot.shown=true
                    tempScreenHold=screen
                    screen="inventory"
                break
            case"f":
                if(inventoryItems.includes("bow")){
                    arrowDrawn=true
                    bowArrow.imgLeft=player.imgLeft
                    bowArrow.imgTop=player.imgTop
                    arrowDirection=playerDirection
                }
                break
        }
    }

    playerWState++
    if(playerWState===10){
        playerWState=1
    }
});

document.addEventListener('keyup', function(event) {
    switch(event.key) {
        case "w":
            player.src=images.playerIBack.src
            break
        case "s":
            player.src=images.playerIForwards.src
            break
        case "a":
            player.src=images.playerLeft0.src
            break
        case "d":
            player.src=images.playerRight0.src
            break
    }
})

let createImage = function(src, xl, yl, w, h,d,hp,mx,def,sh,r,c,a,y,s){
    let img = new Image();
    img.src = src;
    img.imgLeft = xl;
    img.imgTop = yl;
    img.imgWidth = w;
    img.imgHeight = h;
    img.attack = d;
    img.healthPoints= hp;
    img.maxHealth= mx;
    img.defence= def;
    img.shown=sh;
    img.respawns=r;
    img.class=c;
    img.yield=y;
    img.speed=s;
    img.arrrowDirection= a;//only for arrows
    return img;
}


let enemiesUsed=[]
let x
let questCompleted =false
let gold=0
let phase=0
function loop() {
    x = requestAnimationFrame(loop)

    let canvas =document.getElementById("myCanvas")
    let ctx = canvas.getContext("2d")

    if(screen==="game over"){
        background.src=images.gameOver.src
        drawMisc(background)
    }else if(screen==="inventory") {
        drawMisc(inventory)
        drawMisc(inventorySlot)

        for(let i=0; i<inventoryItems.length; i++){

            if(inventoryItems[i]==="bow"){
                bow.imgLeft = 40 + (i % 5) * 131
                bow.imgTop = 145 + Math.floor(i / 5) * 152
                bow.shown=true
                drawMisc(bow)
                bow.shown=false
            }

            if(inventoryItems[i]==="healthPoints"){
                healingPotion.imgLeft = 40 + (i % 5) * 131
                healingPotion.imgTop = 145 + Math.floor(i / 5) * 152
                healingPotion.imgWidth=150
                healingPotion.imgHeight=150
                healingPotion.shown=true
                drawMisc(healingPotion)
                healingPotion.shown=false
            }

            if(inventoryItems[i]==="key"){
                key.imgLeft = 40 + (i % 5) * 131
                key.imgTop = 145 + Math.floor(i / 5) * 152
                key.imgWidth = 150
                key.imgHeight = 150
                key.shown = true
                drawMisc(key)
                key.shown = false
                key.imgWidth = 50
                key.imgHeight = 50
            }

            if(inventoryItems[i]==="maxHealth"){
                hpUp.imgLeft = 40 + (i % 5) * 131
                hpUp.imgTop = 145 + Math.floor(i / 5) * 152
                hpUp.shown=true
                drawMisc(hpUp)
                hpUp.shown=false
            }
        }
    }else{
        //universal
        drawBackground()
        drawMisc(arrow)


        if(speedBoost===true){
            player.speed=20
            if(x===timer+600){
                speedBoost=false
            }
        }else{
            player.speed=5
        }


        //in shop
        if(screen==="shop"){
            insideBuilding=true
            drawMisc(shopBackground)
            if(player.imgTop===500){
                if(player.imgLeft>360&&player.imgLeft<425){
                    screen=1
                    document.getElementById("alerts").innerText="use the arrow to continue"
                }
            }
            if(player.imgTop>345&&player.imgTop<355&&player.imgLeft<475&&player.imgLeft>300){
                document.getElementById("buttonMenu").style.display="block"
            }

        }

        if(screen!=="shop"||player.imgTop>355){
            document.getElementById("buttonMenu").style.display="none"
        }

        //screen 0
        if(screen===0){
            insideBuilding=false

            drawMisc(goblin)
            battleCollision(goblin)
            bowArrowCollision(goblin)

            drawMisc(villager)
            miscCollision(villager)

            miscCollision(key)
            drawMisc(key)

            screenChangeCollision(arrow)

            if(questCompleted){
                arrow.shown = true
            }
            if(goblin.shown===false){
                healingPotion.imgLeft=goblin.imgLeft
                healingPotion.imgTop=goblin.imgTop
                healingPotion.imgWidth=50
                healingPotion.imgHeight=50
                healingPotion.shown=true
            }
            if(player.imgTop<110){
                player.imgTop=110
            }
        }
        //screen 1
        if(screen===1){
            insideBuilding=false

            shop.shown=true
            drawMisc(shop)
            screenChangeCollision(shop)

            screenChangeCollision(arrow)

            drawMisc(villager)
            miscCollision(villager)

            if(player.imgTop<150){
                player.imgTop=150
            }
        }

        //screen 2
        if(screen===2){
            ctx.fillStyle="#514132"
            ctx.fillRect(0,0,750,800)
            drawMisc(background)

            arrow.src=images.arrowLeft.src
            arrow.imgLeft=50
            drawMisc(arrow)

            if(player.imgLeft<25){
                player.imgLeft=25
            }

            if(player.imgLeft>700){
                player.imgLeft=700
            }

            if(player.imgTop>700){
                player.imgTop=700
            }

            if(player.imgTop<230){
                player.imgTop=230
            }

            if(phase===0){
                drawMisc(skeleton)
                bowArrowCollision(skeleton)
                battleCollision(skeleton)
                if(skeleton.shown===false){

                    let enemies=[goblin,goblin1,goblin2,skeleton,skeleton1]

                    phase++

                    for(let i=0;i<5;i++){

                        let j = Math.floor(Math.random()*5)

                        while(enemiesUsed.includes(enemies[j])){
                            j = Math.floor(Math.random()*5)
                        }

                        enemies[j].imgTop=Math.floor(Math.random()*400)+250
                        enemies[j].imgLeft=Math.floor(Math.random()*500)+100

                        enemiesUsed.push(enemies[j])

                        enemies[j].shown=true

                    }
                }
            }

            if(phase===1){

                let allDead=true

                for(let i=0;i<enemiesUsed.length;i++){

                    let enemy = enemiesUsed[i]

                    if(enemy.shown){

                        allDead=false

                        drawMisc(enemy)
                        battleCollision(enemy)
                        bowArrowCollision(enemy)

                    }

                }

                if(allDead){
                    enemiesUsed=[]
                    if(inventoryItems.includes("key")){
                        phase++
                        troll.shown=true
                    }else{
                        phase=0
                    }
                }

            }

            if(phase===2){
                drawMisc(troll)
                bowArrowCollision(troll)
                battleCollision(troll)
                if(troll.shown===false){
                    phase=0
                }
            }



            screenChangeCollision(arrow)

        }

        drawPlayer()

        drawBowArrow()

    }
    console.log("imgLeft: "+player.imgLeft+" imgTop: "+player.imgTop)
    displayStuff()
}

function displayStuff(){
    document.getElementById("playerStatDis").innerText =
        "health: "+player.healthPoints + "\n"+
        "damage: "+player.attack + "\n"+
        "defence: "+player.defence + "\n"+
        "lives: "+player.respawns + "\n"
    document.getElementById("goldDis").innerText = "your gold: "+gold
}

let insideBuilding=false
function drawPlayer(){
    let canvas =document.getElementById("myCanvas")
    let ctx = canvas.getContext("2d")
    if(insideBuilding){
        if(player.imgLeft<260){
            player.imgLeft=260
        }
        if(player.imgLeft>510){
            player.imgLeft=510
        }
        if(player.imgTop<350){
            player.imgTop=350
        }
        if(player.imgTop>500){
            player.imgTop=500
        }
    }else{
        if(player.imgLeft<0){
            player.imgLeft=0
        }
        if(player.imgLeft>725){
            player.imgLeft=725
        }
        if(player.imgTop>800-player.imgHeight){
            player.imgTop=800-player.imgHeight
        }
    }

    if(player.healthPoints>player.maxHealth){
        player.healthPoints=player.maxHealth
    }else if(player.healthPoints<=0){
            let temp=player.respawns-1
           initialize()
            player.respawns=temp
        if(player.respawns<=0){
            screen="game over"
        }

    }
    ctx.drawImage(player,player.imgLeft,player.imgTop,player.imgWidth,player.imgHeight)

    //health Bar
    ctx.fillStyle="black"
    ctx.fillRect(player.imgLeft+15-(player.maxHealth/4),player.imgTop-15,player.maxHealth/2,5)
    ctx.fillStyle="red"
    ctx.fillRect(player.imgLeft+15-(player.maxHealth/4),player.imgTop-15,player.healthPoints/2,5)

}

function drawMisc(par){
    let canvas =document.getElementById("myCanvas")
    let ctx = canvas.getContext("2d")

    if(par===goblin||par===goblin1||par===goblin2){

        if(screen!==0){
            par.attack=player.defence+5
        }

        if(par.imgTop>player.imgTop){
            par.imgTop--
        }

        if(par.imgTop<player.imgTop){
            par.imgTop++
        }

        if(par.imgLeft>player.imgLeft){
            par.imgLeft--
        }

        if(par.imgLeft<player.imgLeft){
            par.imgLeft++
        }
    }


    if(par.shown){
        ctx.drawImage(par, par.imgLeft, par.imgTop, par.imgWidth, par.imgHeight)
        if(par.defence>0){ //if is a character
            ctx.fillStyle="black"
            ctx.fillRect(par.imgLeft+(par.imgWidth/2)-(par.maxHealth/4),par.imgTop-15,par.maxHealth/2,5)
            ctx.fillStyle="red"
            ctx.fillRect(par.imgLeft+(par.imgWidth/2)-(par.maxHealth/4),par.imgTop-15,par.healthPoints/2,5)

        }
    }
}

let screen = 0
function screenChangeCollision(par){
    if(par.imgLeft+par.imgWidth>player.imgLeft && par.imgLeft < player.imgLeft+player.imgWidth &&
        par.imgTop < player.imgTop+player.imgHeight && par.imgTop + par.imgHeight >player.imgTop&&par.shown){

        if(screen===0&&questCompleted){
            background.src= images.streetBackground1.src
            player.imgLeft = 0
            screen=1
            shop.shown=true
            villager.imgLeft=190
            villager.imgTop=385
            villager.shown=true
            document.getElementById("alerts").innerText=""
        }else if(screen===1&&par===arrow){
            background.src=images.arena.src
            player.imgLeft=150
            skeleton.shown=true
            shop.shown=false
            screen=2
            par.imgTop+=50
        }else if(screen===1){
            document.getElementById("buttonMenu").style.visibility="visible"
            screen="shop"
            shopBackground.shown=true
        }else if(screen===2){
            background.src=images.streetBackground1.src
            arrow.src=images.arrowRight.src
            arrow.imgLeft=675
            arrow.shown=true
            skeleton.shown=false
            player.imgLeft=600
            screen=1
            par.imgTop-=50
            shop.shown=true
        }
    }
}

function battleCollision(enemy){
    if(enemy.imgLeft+enemy.imgWidth>player.imgLeft && enemy.imgLeft < player.imgLeft+player.imgWidth &&
        enemy.imgTop < player.imgTop+player.imgHeight && enemy.imgTop + enemy.imgHeight >player.imgTop){

        if(enemy.shown){

            //does damage
            if(player.defence<enemy.attack){
                player.healthPoints-=enemy.attack-player.defence
            }
            if(player.attack>enemy.defence){
                enemy.healthPoints-=player.attack-enemy.defence
            }


            //knockback for no double attacks
            if(player.imgLeft + player.imgWidth/2 > enemy.imgLeft + enemy.imgWidth/2){
                if(player.imgTop + player.imgHeight/2 > enemy.imgTop + enemy.imgHeight/2){
                    if(player.imgLeft + player.imgWidth/2 - (enemy.imgLeft + enemy.imgWidth/2) >
                        player.imgTop + player.imgHeight/2 - (enemy.imgTop + enemy.imgHeight/2)){
                        player.imgLeft += 60
                    }else{
                        player.imgTop += 60
                    }
                }else{
                    if(player.imgLeft + player.imgWidth/2 - (enemy.imgLeft + enemy.imgWidth/2) >
                        enemy.imgTop + enemy.imgHeight/2 - (player.imgTop + player.imgHeight/2)){
                        player.imgLeft += 60
                    }else{
                        player.imgTop -= 60
                    }
                }
            }else{
                if(player.imgTop + player.imgHeight/2 > enemy.imgTop + enemy.imgHeight/2){
                    if(enemy.imgLeft + enemy.imgWidth/2 - (player.imgLeft + player.imgWidth/2) >
                        player.imgTop + player.imgHeight/2 - (enemy.imgTop + enemy.imgHeight/2)){
                        player.imgLeft -= 60
                    }else{
                        player.imgTop += 60
                    }
                }else{
                    if(enemy.imgLeft + enemy.imgWidth/2 - (player.imgLeft + player.imgWidth/2) >
                        enemy.imgTop + enemy.imgHeight/2 - (player.imgTop + player.imgHeight/2)){
                        player.imgLeft -= 60
                    }else{
                        player.imgTop -= 60
                    }
                }
            }



            if(enemy.healthPoints<=0) {



                //respawn system
                if(enemy.respawns<=0){
                    //enemy is ded

                    enemy.shown = false

                    gold += enemy.yield



                }else{
                    //resets enemy (enemy still alive/respawn)
                    enemy.imgLeft = Math.floor(Math.random() * 600)+100
                    enemy.imgTop = Math.floor(Math.random() * 600)+100

                    enemy.shown = true
                    drawMisc(enemy)
                }

                //if it's a goblin in scene 1
                if(screen===0&&enemy.src===goblin.src&&goblin.shown===false){
                    key.imgLeft=goblin.imgLeft
                    key.imgTop=goblin.imgTop
                    key.shown=true
                }

                enemy.healthPoints = enemy.maxHealth
                enemy.respawns--


            }
        }
    }
}

function miscCollision(par){
    if(par.imgLeft + par.imgWidth > player.imgLeft && par.imgLeft < player.imgLeft + player.imgWidth &&
        par.imgTop < player.imgTop + player.imgHeight && par.imgTop + par.imgHeight > player.imgTop){

        if(par.shown){

            if(par===key){
                inventoryItems.push("key")
                document.getElementById("alerts").innerText="return the key to me"
                villager.shown=true
            }


            if(par===villager){
                if(screen===1&&inventoryItems.includes("key")){
                    console.log("blah")
                }else if(screen===1){
                    document.getElementById("alerts").innerText="enter the shop to buy items"
                }else if(inventoryItems.includes("key")){
                    questCompleted = true
                    document.getElementById("alerts").innerText="use the arrow to move on"
                    gold+=villager.yield
                    for(let i=0;i<inventoryItems.length;i++){
                        if(inventoryItems[i]==="key"){
                            inventoryItems.splice(i,1)
                        }
                    }
                }else{
                    goblin.shown=true
                    document.getElementById("alerts").innerText="go kill the goblin to get the key."
                }
            }

            //knockback from battle collision for no double interactions
            if(player.imgLeft + player.imgWidth/2 > par.imgLeft + par.imgWidth/2){
                if(player.imgTop + player.imgHeight/2 > par.imgTop + par.imgHeight/2){
                    if(player.imgLeft + player.imgWidth/2 - (par.imgLeft + par.imgWidth/2) >
                        player.imgTop + player.imgHeight/2 - (par.imgTop + par.imgHeight/2)){
                        player.imgLeft += 60
                    }else{
                        player.imgTop += 60
                    }
                }else{
                    if(player.imgLeft + player.imgWidth/2 - (par.imgLeft + par.imgWidth/2) >
                        par.imgTop + par.imgHeight/2 - (player.imgTop + player.imgHeight/2)){
                        player.imgLeft += 60
                    }else{
                        player.imgTop -= 60
                    }
                }
            }else{
                if(player.imgTop + player.imgHeight/2 > par.imgTop + par.imgHeight/2){
                    if(par.imgLeft + par.imgWidth/2 - (player.imgLeft + player.imgWidth/2) >
                        player.imgTop + player.imgHeight/2 - (par.imgTop + par.imgHeight/2)){
                        player.imgLeft -= 60
                    }else{
                        player.imgTop += 60
                    }
                }else{
                    if(par.imgLeft + par.imgWidth/2 - (player.imgLeft + player.imgWidth/2) >
                        par.imgTop + par.imgHeight/2 - (player.imgTop + player.imgHeight/2)){
                        player.imgLeft -= 60
                    }else{
                        player.imgTop -= 60
                    }
                }
            }
            par.shown=false
        }
    }
}

function drawBackground(){
    let canvas =document.getElementById("myCanvas")
    let ctx = canvas.getContext("2d")
    ctx.drawImage(background,background.imgLeft,background.imgTop,background.imgWidth,background.imgHeight)
}


let timer = 0
let speedBoost =false
let statNum=10
function upgradeStats(stat,item){
    if(inventoryItems.includes(item)){
        document.getElementById("alerts").innerText="you already have this"
    }else if(gold>=statNum) {

        gold -=statNum

        document.getElementById("alerts").innerText=""

        if(item==="speed") {
            speedBoost=true
            timer=x
        }else if(item==="sword"||item==="armor"){
            statNum+=statNum/2
            player[stat]+=statNum
        }else{
            inventoryItems.push(item)

            //calculate inventory position
            if(inventoryItems.length<=10) {
                calcInvPos(item)
            }
        }

    }else{
        document.getElementById("alerts").innerText="you dont have enough gold"
    }
}

function calcInvPos(item){
    let i = inventoryItems.length-1

    if(item==="bow"){
        bow.imgLeft = 40 + (i % 5) * 131
        bow.imgTop = 145 + Math.floor(i / 5) * 152
    }

    if(item==="healthPoints"){
        healingPotion.imgLeft = 40 + (i % 5) * 131
        healingPotion.imgTop = 145 + Math.floor(i / 5) * 152
    }

    if(item==="maxHealth"){
        hpUp.imgLeft = 40 + (i % 5) * 131
        hpUp.imgTop = 145 + Math.floor(i / 5) * 152
    }
}

function drawBowArrow(){
    let canvas =document.getElementById("myCanvas")
    let ctx = canvas.getContext("2d")

    if(arrowDrawn){
        switch(arrowDirection){
            case"forward":
                bowArrow.imgTop-=10
                bowArrow.src=images.arrowUp.src
                bowArrow.imgHeight=50
                bowArrow.imgWidth=10
                break
            case "backward":
                bowArrow.imgTop+=10
                bowArrow.src=images.arrowDown.src
                bowArrow.imgHeight=50
                bowArrow.imgWidth=10
                break
            case "left":
                bowArrow.imgLeft-=10
                bowArrow.src=images.arrowLeft.src
                bowArrow.imgHeight=10
                bowArrow.imgWidth=50
                break
            case"right":
                bowArrow.imgLeft+=10
                bowArrow.src=images.arrowRight.src
                bowArrow.imgHeight=10
                bowArrow.imgWidth=50
                break
        }
        ctx.drawImage(bowArrow,bowArrow.imgLeft,bowArrow.imgTop,bowArrow.imgWidth,bowArrow.imgHeight)
    }
}

function bowArrowCollision(enemy){
    if(arrowDrawn && enemy.shown &&
        enemy.imgLeft+enemy.imgWidth>bowArrow.imgLeft && enemy.imgLeft < bowArrow.imgLeft+bowArrow.imgWidth &&
        enemy.imgTop < bowArrow.imgTop+bowArrow.imgHeight && enemy.imgTop + enemy.imgHeight >bowArrow.imgTop){

        if(player.attack>=enemy.defence){
            enemy.healthPoints-=player.attack-enemy.defence
            arrowDrawn=false
        }

        if(enemy.healthPoints<=0) {

            //respawn system
            if(enemy.respawns <= 0){
                //enemy is ded

                enemy.shown = false

                gold += enemy.yield



            }else{
                //resets enemy (enemy still alive/respawn)
                enemy.imgLeft = Math.floor(Math.random() * 600)+100
                enemy.imgTop = Math.floor(Math.random() * 600)+100

                enemy.shown = true
                drawMisc(enemy)
            }

            enemy.healthPoints = enemy.maxHealth
            enemy.respawns--


        }
    }
}

function buyKey(){
    if(gold>=800){
        inventoryItems.push("key")
        gold-=800
    }
}

 loadImages()
