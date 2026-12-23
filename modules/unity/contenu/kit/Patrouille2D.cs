using UnityEngine;

// PISTES 2D et ISO : un surveillant va d'un point à l'autre, sans fin.
// Crée des objets vides (PointA, PointB…) et glisse-les dans la liste Points.
public class Patrouille2D : MonoBehaviour
{
    [SerializeField] private Transform[] points;
    [SerializeField] private float vitesse = 2f;

    private int numero = 0;

    void Update()
    {
        if (points.Length == 0) return;

        Vector3 but = points[numero].position;
        transform.position = Vector3.MoveTowards(transform.position, but, vitesse * Time.deltaTime);

        if (Vector3.Distance(transform.position, but) < 0.05f)
        {
            numero++;
            if (numero >= points.Length) numero = 0;
        }
    }
}
