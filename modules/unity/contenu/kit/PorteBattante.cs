using UnityEngine;

// PISTE 3D : une porte qui tourne sur ses gonds.
// Pose ce script sur un objet vide « Gonds » placé au bord de la porte ; la porte (Cube) est son enfant.
// Appelle Basculer() depuis une ZoneInteraction3D.
public class PorteBattante : MonoBehaviour
{
    [SerializeField] private float angleOuvert = 90f;
    [SerializeField] private float degresParSeconde = 180f;

    private bool ouverte = false;
    private float angle = 0f;

    public void Basculer()
    {
        ouverte = !ouverte;
    }

    void Update()
    {
        float but = ouverte ? angleOuvert : 0f;
        angle = Mathf.MoveTowards(angle, but, degresParSeconde * Time.deltaTime);
        transform.localRotation = Quaternion.Euler(0f, angle, 0f);
    }
}
