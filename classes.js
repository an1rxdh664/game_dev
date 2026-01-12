class Boundary{
    static width = 48;
    static height = 48;
    constructor({position}){
        this.position = position;
        this.width = 48
        this.height = 48 
    }

    draw(){
        context.fillStyle = 'rgba(255, 0, 0, 0.0)';
        context.fillRect(this.position.x, this.position.y, this.width, this.height);
    }
}

class Sprite{
    constructor({
        position,
        image,
        frames = { max: 1, hold: 10 },
        sprites,
        animate = false}){
        this.position = position;
        this.image = image;
        this.frames = {...frames, val: 0, elapsed: 0};

        this.image.onload = () => {
            this.width = this.image.width / this.frames.max;
            this.height = this.image.height;
        }

        this.animate = animate;
        this.sprites = sprites;
        this.opacity = 1;
    }

    draw() {
        context.save();
        context.globalAlpha = this.opacity; 
        context.drawImage(this.image,
            this.frames.val * this.width,
            0,
            this.image.width / this.frames.max,
            this.image.height,

            this.position.x,
            this.position.y,

            this.image.width / this.frames.max,
            this.image.height
        );
        context.restore();

        if(!this.animate) return; // Do nothing when the player is not moving

        if(this.frames.max > 1) this.frames.elapsed++;

        if(this.frames.elapsed % this.frames.hold === 0){
            if(this.frames.val < this.frames.max - 1) this.frames.val++;
            else this.frames.val = 0;
        }
    }
    attack({attack, recipient}) {
        const timeLine = gsap.timeline(); // A method of the gsap library to add animations one after the another
        timeLine.to(this.position, {
            x: this.position.x - 20
        }).to(this.position, {
            x: this.position.x + 40,
            duration: 0.1, // sets the speed for the motion, a elastic effect.
            onComplete() {
                gsap.to(recipient.position, {
                    x: recipient.position.x + 10,
                    yoyo: true,
                    repeat: 5,
                    duration: 0.08,
                })
                gsap.to(recipient, {
                    opacity: 0,
                    yoyo: true,
                    repeat: 5,
                    duration: 0.08
                })
            }
        }).to(this.position, {
            x: this.position.x
        })
    }
}