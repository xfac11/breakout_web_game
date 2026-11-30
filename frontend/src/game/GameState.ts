export class GameState
{
    score = 0;
    lives: number;

    constructor (lives = 3)
    {
        this.lives = lives;
    }

    addBrickScore (points = 100): void
    {
        this.score += points;
    }

    loseLife (): void
    {
        this.lives = Math.max(0, this.lives - 1);
    }

    get isGameOver (): boolean
    {
        return this.lives <= 0;
    }
}
