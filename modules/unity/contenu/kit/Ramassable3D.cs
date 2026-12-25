using UnityEngine;

// PISTE 3D : un objet à ramasser (livre, clé, étoile…).
// Sur l'objet : un Collider avec Is Trigger coché. Le joueur porte le tag Player.
public class Ramassable3D : MonoBehaviour
{
    [SerializeField] private int points = 1;

    void OnTriggerEnter(Collider autre)
    {
        if (!autre.CompareTag("Player")) return;
        GameManager.Instance.AjouterPoints(points);
        Destroy(gameObject);
    }
}
