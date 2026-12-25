using UnityEngine;

// PISTES 2D et ISO : un objet à ramasser (livre, clé, étoile…).
// Sur l'objet : un Collider 2D avec Is Trigger coché. Le joueur porte le tag Player.
public class Ramassable2D : MonoBehaviour
{
    [SerializeField] private int points = 1;

    void OnTriggerEnter2D(Collider2D autre)
    {
        if (!autre.CompareTag("Player")) return;
        GameManager.Instance.AjouterPoints(points);
        Destroy(gameObject);
    }
}
