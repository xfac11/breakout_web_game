import { GameObjects, Scene } from 'phaser';
import { Paddle } from './Paddle';

export class Ball extends GameObjects.Ellipse
{
    private readonly ballRadius: number;
    readonly speed = 420;
    velocityX = 0;
    velocityY = 0;
    private launched = false;

    constructor (scene: Scene, x: number, y: number, radius = 10)
    {
        super(scene, x, y, radius * 2, radius * 2, 0xffd700);

        this.ballRadius = radius;
        scene.add.existing(this);
        this.setStrokeStyle(2, 0xffffff);
    }

    get radius (): number
    {
        return this.ballRadius;
    }

    get isLaunched (): boolean
    {
        return this.launched;
    }

    launch (): void
    {
        if (this.launched)
        {
            return;
        }

        this.launched = true;
        this.velocityX = this.speed * 0.55;
        this.velocityY = -this.speed * 0.835;
    }

    update (paddle: Paddle, delta: number): void
    {
        if (!this.launched)
        {
            this.attachToPaddle(paddle);
            return;
        }

        const seconds = delta / 1000;
        this.x += this.velocityX * seconds;
        this.y += this.velocityY * seconds;
    }

    reset (paddle: Paddle): void
    {
        this.launched = false;
        this.velocityX = 0;
        this.velocityY = 0;
        this.attachToPaddle(paddle);
    }

    private attachToPaddle (paddle: Paddle): void
    {
        this.x = paddle.x;
        this.y = paddle.y - paddle.height / 2 - this.radius - 2;
    }

}
