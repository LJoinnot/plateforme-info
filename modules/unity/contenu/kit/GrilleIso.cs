using UnityEngine;

// PISTE 2D ISO : passer d'une case (colonne, ligne) à une position dans la scène, et l'inverse.
// Cases de 1 de large sur 0,5 de haut. Rien à poser sur un objet : appelle GrilleIso.VersMonde(3, 2).
public static class GrilleIso
{
    public static Vector2 VersMonde(int colonne, int ligne)
    {
        float x = (colonne - ligne) * 0.5f;
        float y = (colonne + ligne) * 0.25f;
        return new Vector2(x, y);
    }

    public static Vector2Int VersCase(Vector2 position)
    {
        int colonne = Mathf.RoundToInt(position.x + position.y * 2f);
        int ligne = Mathf.RoundToInt(position.y * 2f - position.x);
        return new Vector2Int(colonne, ligne);
    }
}
