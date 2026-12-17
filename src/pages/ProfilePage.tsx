import { Link, useParams } from "react-router";
import { Avatar } from "../components/Avatar";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { useDeletePost } from "../hooks/useDeletePost";
import { usePosts } from "../hooks/usePosts";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useToggleLike } from "../hooks/useToggleLike";
import { useUpdatePost } from "../hooks/useUpdatePost";
import "./ProfilePage.css";

export function ProfilePage() {
  const { username } = useParams();
  const { user: me } = useAuth();
  const { data: posts = [], isPending, error } = usePosts();
  const toggleLike = useToggleLike();
  const toggleFavorite = useToggleFavorite();
  const updatePost = useUpdatePost();
  const deletePost = useDeletePost();

  const targetUsername = username ?? "";
  const userPosts = posts.filter((p) => p.author.username === targetUsername);

  const profileUser =
    userPosts[0]?.author ??
    (me && me.username === targetUsername ? me : null);

  const postCount = userPosts.length;
  const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);

  return (
    <Layout header={<Header />}>
      <div className="profile-back">
        <Link to="/feed">← Retour au fil</Link>
      </div>

      <section className="profile-header" aria-label="Profil utilisateur">
        {profileUser ? (
          <>
            <Avatar user={profileUser} size={64} />
            <div className="profile-header__info">
              <h2 className="profile-header__name">{profileUser.displayName}</h2>
              <p className="profile-header__handle">@{profileUser.username}</p>
              {profileUser.bio && <p className="profile-header__bio">{profileUser.bio}</p>}
              <p className="profile-header__stats">
                <span>
                  <strong>{postCount}</strong> {postCount <= 1 ? "post" : "posts"}
                </span>
                <span>
                  <strong>{totalLikes}</strong> {totalLikes <= 1 ? "like reçu" : "likes reçus"}
                </span>
              </p>
            </div>
          </>
        ) : (
          <div className="profile-header__info">
            <h2 className="profile-header__name">@{targetUsername}</h2>
            <p className="profile-header__stats">
              <span>
                <strong>0</strong> post
              </span>
              <span>
                <strong>0</strong> like reçu
              </span>
            </p>
          </div>
        )}
      </section>

      {isPending ? (
        <p className="feed-status">Chargement…</p>
      ) : error ? (
        <p className="field__error" role="alert">
          Erreur : {error.message}
        </p>
      ) : (
        <Feed
          posts={userPosts}
          currentUserId={me?.id ?? ""}
          query=""
          sortMode="recent"
          onToggleLike={(postId) => toggleLike.mutate(postId)}
          onToggleFavorite={(postId) => toggleFavorite.mutate(postId)}
          onUpdate={(postId, content, onSuccess) =>
            updatePost.mutate({ postId, content }, { onSuccess })
          }
          onDelete={(postId) => deletePost.mutate(postId)}
          isUpdating={updatePost.isPending}
        />
      )}
    </Layout>
  );
}
