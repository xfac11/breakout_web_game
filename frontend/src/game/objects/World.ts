import { Scene } from 'phaser';
import { Ball } from './Ball';
import { Brick } from './Brick';
import { BrickLayout } from './BrickLayout';
import { Paddle } from './Paddle';

export class World
{
    readonly brickLayout: BrickLayout;
    private readonly gameWidth: number;
    private readonly gameHeight: number;

    constructor (scene: Scene, brickLayout = new BrickLayout(scene))
    {
        this.brickLayout = brickLayout;
        this.gameWidth = scene.scale.width;
        this.gameHeight = scene.scale.height;
    }

    update (ball: Ball, paddle: Paddle): { brickDestroyed: boolean; ballLost: boolean }
    {
        this.bounceOffWalls(ball);
        this.bounceOffPaddle(ball, paddle);
        const brickDestroyed = this.handleBrickCollisions(ball);
        let ballLost = false;

        if (ball.y - ball.radius > this.gameHeight)
        {
            ball.reset(paddle);
            ballLost = true;
        }

        return { brickDestroyed, ballLost };
    }

    private bounceOffWalls (ball: Ball): void
    {
        if (ball.x - ball.radius <= 0)
        {
            ball.x = ball.radius;
            ball.velocityX = Math.abs(ball.velocityX);
        }
        else if (ball.x + ball.radius >= this.gameWidth)
        {
            ball.x = this.gameWidth - ball.radius;
            ball.velocityX = -Math.abs(ball.velocityX);
        }

        if (ball.y - ball.radius <= 0)
        {
            ball.y = ball.radius;
            ball.velocityY = Math.abs(ball.velocityY);
        }
    }

    private bounceOffPaddle (ball: Ball, paddle: Paddle): void
    {
        if (ball.velocityY >= 0)
        {
            const paddleLeft = paddle.x - paddle.width / 2;
            const paddleRight = paddle.x + paddle.width / 2;
            const paddleTop = paddle.y - paddle.height / 2;

            if (
                ball.y + ball.radius >= paddleTop
                && ball.y - ball.radius <= paddle.y + paddle.height / 2
                && ball.x + ball.radius >= paddleLeft
                && ball.x - ball.radius <= paddleRight
            )
            {
                const relativeHit = (ball.x - paddle.x) / (paddle.width / 2);
                const clampedHit = Math.max(-1, Math.min(1, relativeHit));
                const angle = clampedHit * Math.PI / 3;

                ball.x = Math.max(paddleLeft + ball.radius, Math.min(paddleRight - ball.radius, ball.x));
                ball.y = paddleTop - ball.radius - 1;
                ball.velocityX = ball.speed * Math.sin(angle);
                ball.velocityY = -Math.abs(ball.speed * Math.cos(angle));
            }
        }
    }

    private handleBrickCollisions (ball: Ball): boolean
    {
        for (const brick of this.brickLayout.activeBricks)
        {
            if (this.circleIntersectsRectangle(ball, brick))
            {
                this.resolveBrickCollision(ball, brick);
                return brick.hit();
            }
        }

        return false;
    }

    private circleIntersectsRectangle (ball: Ball, brick: Brick): boolean
    {
        const left = brick.x - brick.width / 2;
        const right = brick.x + brick.width / 2;
        const top = brick.y - brick.height / 2;
        const bottom = brick.y + brick.height / 2;
        const closestX = Math.max(left, Math.min(ball.x, right));
        const closestY = Math.max(top, Math.min(ball.y, bottom));
        const differenceX = ball.x - closestX;
        const differenceY = ball.y - closestY;

        return differenceX * differenceX + differenceY * differenceY <= ball.radius * ball.radius;
    }

    private resolveBrickCollision (ball: Ball, brick: Brick): void
    {
        const left = brick.x - brick.width / 2;
        const right = brick.x + brick.width / 2;
        const top = brick.y - brick.height / 2;
        const bottom = brick.y + brick.height / 2;
        const overlapLeft = ball.x + ball.radius - left;
        const overlapRight = right - (ball.x - ball.radius);
        const overlapTop = ball.y + ball.radius - top;
        const overlapBottom = bottom - (ball.y - ball.radius);
        const minimumOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

        if (minimumOverlap === overlapLeft)
        {
            ball.x = left - ball.radius;
            ball.velocityX = -Math.abs(ball.velocityX);
        }
        else if (minimumOverlap === overlapRight)
        {
            ball.x = right + ball.radius;
            ball.velocityX = Math.abs(ball.velocityX);
        }
        else if (minimumOverlap === overlapTop)
        {
            ball.y = top - ball.radius;
            ball.velocityY = -Math.abs(ball.velocityY);
        }
        else
        {
            ball.y = bottom + ball.radius;
            ball.velocityY = Math.abs(ball.velocityY);
        }
    }
}
